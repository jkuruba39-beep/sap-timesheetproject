sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "timesheetproject/model/EmployeeTimeSheet",
    "sap/m/BusyIndicator"
], function (Controller, EmployeeTimeSheet,BusyIndicator) {
    "use strict";

    return Controller.extend("timesheetproject.controller.TimeSheet", {

    
        onInit: function () {

            // Load model from EmployeeTimeSheet factory
            const oModel = EmployeeTimeSheet.createEmployeeTimeSheetModel();

            // Add weekly total entry at bottom of each week's entries
            const aWeeks = oModel.getProperty("/Weeks");

            aWeeks.forEach(week => {
                const totalEntry = this.createWeeklyTotalEntry(week.entries);
                week.entries.push(totalEntry);
            });

            // Attach model to view
            this.getView().setModel(oModel, "EmployeeTimeSheetModel");
        },

        /* ===========================================================
                                CREATE WEEKLY TOTAL ROW
        ============================================================ */
        createWeeklyTotalEntry: function (entries) {

            const numDays = entries[0].hours.length;
            const dailyTotals = new Array(numDays).fill(0);

            // Sum hours column-wise
            entries.forEach(entry => {
                if ((entry.hours)) {
                       entry.hours.forEach((hour, idx) => {
                        dailyTotals[idx] += hour || 0;
                    });
                }
            });

            return {
                EmployeeId: "",
                EmployeeName: "",
                PositionTitle: "",
                PAFNum: "",
                hours: dailyTotals.map(val => parseFloat(val.toFixed(1))),
                isTotalRow: true
            };
        },

        /* ===========================================================
                        FORMATTER → TOTAL MAN HOURS TEXT
        ============================================================ */
        calculateWeeklyTotal: function (entries) {

            const numDays = entries[0]?.hours?.length || 0;
            const dailyTotals = [];

            for (let i = 0; i < numDays; i++) {
                dailyTotals.push(0);
            }

            // Sum each day
            entries.forEach(entry => {
                if (Array.isArray(entry.hours)) {
                    entry.hours.forEach((hour, idx) => {
                        dailyTotals[idx] += hour || 0;
                    });
                }
            });

            // Return formatted string
            return dailyTotals.map(val => val.toFixed(0)).join("   |   ");
        },

        /* ===========================================================
                        FORMATTER → EMPLOYEE NAME / TOTAL LABEL
        ============================================================ */
        formatEmployeeName: function (name, isTotalRow) {
            return isTotalRow ? " WeeklyTotal" : name;
        },

        /* ===========================================================
                            DOWNLOAD PDF FUNCTION
        ============================================================ */
       onDownloadPDF: async function () {

    sap.ui.core.BusyIndicator.show(0);   // ⬅️ Show spinning loader immediately

    const html2canvas = window.html2canvas;
    const jsPDF = window.jspdf.jsPDF;

    const pdf = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" }, true);

    const oIconTabBar = this.byId("iconTabBar");
    const aItems = oIconTabBar.getItems();

    const oHidden = this.byId("pdfHiddenContainer");
    oHidden.destroyItems();

    const tableBlocks = [];

    aItems.forEach((oTab) => {

        const oBlockVBox = new sap.m.VBox();

        oTab.getContent().forEach((oControl) => {
            const oClonedControl = oControl.clone();
            oBlockVBox.addItem(oClonedControl);
        });

        oHidden.addItem(oBlockVBox);
        tableBlocks.push(oBlockVBox);
    });

    sap.ui.getCore().applyChanges();

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const margin = 10;
    const usableWidth = pdfWidth - 2 * margin;

    try {

        for (let i = 0; i < tableBlocks.length; i++) {

            const block = tableBlocks[i];
            const domRef = block.getDomRef();
            if (!domRef) continue;

            domRef.style.fontSize = "150%";

            const canvas = await html2canvas(domRef, {
                scale: 1.0,
                useCORS: true
            });

            const imgData = canvas.toDataURL("image/jpeg", 0.90);
            const imgHeight = (canvas.height * usableWidth) / canvas.width;

            if (i > 0) {
                pdf.addPage();
            }

            pdf.addImage(imgData, "JPEG", margin, margin, usableWidth, imgHeight);
        }

        pdf.save("Timesheet.pdf");

    } catch (error) {
        console.error("Error generating PDF:", error);

    } finally {

        tableBlocks.forEach(block => block.destroy());

        BusyIndicator.hide();   // ⬅️ Hide spinning loader
    }
}

    });
});
 
