sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "timesheetproject/model/EmployeeTimeSheet",
   
], function (Controller, EmployeeTimeSheet) {
    "use strict";

    return Controller.extend("timesheetproject.controller.TimeSheet", {
        onInit: function () {
            const oModel = EmployeeTimeSheet.createEmployeeTimeSheetModel();

            // Add weekly total rows to each week's entries
               const aWeeks = oModel.getProperty("/Weeks");
               aWeeks.forEach(week => {
                const totalEntry = this.createWeeklyTotalEntry(week.entries);
                week.entries.push(totalEntry);
            });

            this.getView().setModel(oModel, "EmployeeTimeSheetModel");
        },

        createWeeklyTotalEntry: function (entries) {
            const numDays = entries[0]?.hours?.length || 0;
            const dailyTotals = new Array(numDays).fill(0);

            entries.forEach(entry => {
                if (Array.isArray(entry.hours)) {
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
               calculateWeeklyTotal: function (entries) {
           

            const numDays = entries[0]?.hours?.length || 0;//if any part of the chain is null or undefined, you'll get
                                                            //  a TypeError. To avoid this, you can use optional chaining:
           const dailyTotals = [];
               for (let i = 0; i < numDays; i++) {
               dailyTotals.push(0);
                         }
                         

            entries.forEach(entry => {
                if (Array.isArray(entry.hours)) {
                    entry.hours.forEach((hour, idx) => {
                        dailyTotals[idx] += hour || 0;
                    });
                }
            });

            return dailyTotals.map(val => val.toFixed(0)).join("   |   ");
        },

        formatEmployeeName: function (name, isTotalRow) {
            return isTotalRow ? " WeeklyTotal" : name;
        
        // },

        // calculateTotal: function (aHours) {
        //     if (!Array.isArray(aHours)) {
        //         return "0";
        //     }
        //     const iTotal = aHours.reduce(function (sum, value) {
        //         return sum + (parseFloat(value) || 0);
        //     }, 0);
        //     return iTotal.toFixed(1);
        },

     
       onDownloadPDF: async function () {
  const html2canvas = window.html2canvas;
  const jsPDF = window.jspdf.jsPDF;

   const pdf = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" },true); // Portrait, mm, A4
  const oIconTabBar = this.byId("iconTabBar");
  const aItems = oIconTabBar.getItems();

  const oHidden = this.byId("pdfHiddenContainer");
  oHidden.destroyItems(); // Clean previous content

  const tableBlocks = [];

  // Clone each tab’s content into a new VBox
  aItems.forEach((oTab) => {
    const oBlockVBox = new sap.m.VBox();
    oTab.getContent().forEach((oControl) => {
      const oClonedControl = oControl.clone(); // Clone the table
      oBlockVBox.addItem(oClonedControl);
    });
    oHidden.addItem(oBlockVBox); // Add to hidden container
    tableBlocks.push(oBlockVBox);
  });

  sap.ui.getCore().applyChanges();

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();
  const margin = 10;
  const usableWidth = pdfWidth - 2 * margin;

  try {
    for (let i = 0; i < tableBlocks.length; i++) {
      const block = tableBlocks[i];
      const domRef = block.getDomRef();

      if (!domRef) continue;

      // Increase font size for better readability
      domRef.style.fontSize = "150%";

      // Capture the DOM as canvas
      const canvas = await html2canvas(domRef, {
        scale: 1.0,
        useCORS: true
      });

      const imgData = canvas.toDataURL("image/jpeg", 0.90);
      const imgHeight = (canvas.height * usableWidth) / canvas.width;

      // Only add a new page if it's not the first table
      if (i > 0) {
        pdf.addPage();
      }

      pdf.addImage(imgData, "JPEG", margin, margin, usableWidth, imgHeight);
    }

    pdf.save("Timesheet.pdf");
  } catch (error) {
    console.error("Error generating PDF:", error);
  } finally {
    // Cleanup after export
    tableBlocks.forEach(block => block.destroy());
  }
}



   



        

        


       
    });
});  