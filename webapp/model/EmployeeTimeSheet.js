sap.ui.define([
  "sap/ui/model/json/JSONModel"
], function(JSONModel) {
  "use strict";

  return {
    createEmployeeTimeSheetModel: function() {
      var oModel = new JSONModel({
        Weeks: [
          // Week 1
          {
            entries: [
              { EmployeeId: 1, EmployeeName: "Tamojit Chatterjee", PositionTitle: "Document Collector/BIM Engineer", PAFNum: 15, hours: [2, 4, 6, 8, 10] },
              { EmployeeId: 2, EmployeeName: "Tyrer Philip", PositionTitle: "Project Director", PAFNum: 5, hours: [1, 2, 5, 6, 8] },
              { EmployeeId: 3, EmployeeName: "Richard Childs", PositionTitle: "Commical Manager", PAFNum: 17, hours: [3, 3, 4, 5, 8] },
              { EmployeeId: 4, EmployeeName: "Paolo Muiri", PositionTitle: "Senior Project Manager", PAFNum: 6, hours: [0, 1, 3, 6, 5] },
              { EmployeeId: 5, EmployeeName: "James Akkawi", PositionTitle: "Design/Technical Director", PAFNum: 4, hours: [5, 6, 5,5,6] },
              { EmployeeId: 6, EmployeeName: "Abdulaziz Alshanqiti", PositionTitle: "Administer/ Dc", PAFNum: 4, hours: [4, 3, 2, 1, 0] },
              { EmployeeId: 7, EmployeeName: "Khalid Ali", PositionTitle: "Junior Project Manager", PAFNum: 14, hours: [2, 2, 2, 2, 2] },
              { EmployeeId: 8, EmployeeName: "Preetam Deshmukh", PositionTitle: "Project control Manager", PAFNum: 20, hours: [1, 1, 1, 1, 1] },
              { EmployeeId: 9, EmployeeName: "Slobodan Prosenica", PositionTitle: "Design Director", PAFNum: 16, hours: [6, 6, 6, 6, 6] },
              { EmployeeId: 10, EmployeeName: "Dimitrios Apostolou", PositionTitle: "Design Manager (MEP)(UG)", PAFNum: 12, hours: [7, 7, 7, 7, 7] }
            ]
          },

          // Week 2
          {
            entries: [
              { EmployeeId: 1, EmployeeName: "Tamojit Chatterjee", PositionTitle: "Document Collector/BIM Engineer", PAFNum: 15, hours: [0,3, 2, 4, 5, 2,0] },
              { EmployeeId: 2, EmployeeName: "Tyrer Philip", PositionTitle: "Project Director", PAFNum: 5, hours: [0, 5, 6, 7, 6, 5, 0] },
              { EmployeeId: 3, EmployeeName: "Richard Childs", PositionTitle: "Commical Manager", PAFNum: 17, hours: [0, 8, 5, 4, 6, 3, 0] },
              { EmployeeId: 4, EmployeeName: "Paolo Muiri", PositionTitle: "Senior Project Manager", PAFNum: 6, hours: [0, 6, 6, 6, 6, 6, 0] },
              { EmployeeId: 5, EmployeeName: "James Akkawi", PositionTitle: "Design/Technical Director", PAFNum: 4, hours: [0, 2, 2, 2, 2, 2, 0] },
              { EmployeeId: 6, EmployeeName: "Abdulaziz Alshanqiti", PositionTitle: "Administer/ Dc", PAFNum: 4, hours: [0, 0, 0, 0, 0, 0, 0] },
              { EmployeeId: 7, EmployeeName: "Khalid Ali", PositionTitle: "Junior Project Manager", PAFNum: 14, hours: [0, 2, 3, 4, 5, 6, 0] },
              { EmployeeId: 8, EmployeeName: "Preetam Deshmukh", PositionTitle: "Project control Manager", PAFNum: 20, hours: [0, 6, 5, 4, 3, 2, 0] },
              { EmployeeId: 9, EmployeeName: "Slobodan Prosenica", PositionTitle: "Design Director", PAFNum: 16, hours: [0, 4, 4, 4, 4, 4, 0] },
              { EmployeeId: 10, EmployeeName: "Dimitrios Apostolou", PositionTitle: "Design Manager (MEP)(UG)", PAFNum: 12, hours: [0, 5, 5, 5, 5, 5, 0] }
            ]
          },

          // Week 3
          {
            entries: [
              { EmployeeId: 1, EmployeeName: "Tamojit Chatterjee", PositionTitle: "Document Collector/BIM Engineer", PAFNum: 15, hours: [0, 2, 2, 2, 2, 2, 0] },
              { EmployeeId: 2, EmployeeName: "Tyrer Philip", PositionTitle: "Project Director", PAFNum: 5, hours: [0, 3, 3, 3, 3, 3, 0] },
              { EmployeeId: 3, EmployeeName: "Richard Childs", PositionTitle: "Commical Manager", PAFNum: 17, hours: [0, 4, 4, 4, 4, 4, 0] },
              { EmployeeId: 4, EmployeeName: "Paolo Muiri", PositionTitle: "Senior Project Manager", PAFNum: 6, hours: [0, 5, 5, 5, 5, 5, 0] },
              { EmployeeId: 5, EmployeeName: "James Akkawi", PositionTitle: "Design/Technical Director", PAFNum: 4, hours: [0, 6, 6, 6, 6, 6, 0] },
              { EmployeeId: 6, EmployeeName: "Abdulaziz Alshanqiti", PositionTitle: "Administer/ Dc", PAFNum: 4, hours: [0, 7, 7, 7, 7, 7, 0] },
              { EmployeeId: 7, EmployeeName: "Khalid Ali", PositionTitle: "Junior Project Manager", PAFNum: 14, hours: [0, 8, 8, 8, 8, 8, 0] },
              { EmployeeId: 8, EmployeeName: "Preetam Deshmukh", PositionTitle: "Project control Manager", PAFNum: 20, hours: [0, 9, 9, 9, 9, 9, 0] },
              { EmployeeId: 9, EmployeeName: "Slobodan Prosenica", PositionTitle: "Design Director", PAFNum: 16, hours: [0, 10, 10, 10, 10, 10, 0] },
              { EmployeeId: 10, EmployeeName: "Dimitrios Apostolou", PositionTitle: "Design Manager (MEP)(UG)", PAFNum: 12, hours: [0, 11, 11, 11, 11, 11, 0] }
            ]
          },

         
          // Week 4
          {
            entries: [
              { EmployeeId: 1, EmployeeName: "Tamojit Chatterjee", PositionTitle: "Document Collector/BIM Engineer", PAFNum: 15, hours: [0, 1, 0, 1, 0, 1, 0] },
              { EmployeeId: 2, EmployeeName: "Tyrer Philip", PositionTitle: "Project Director", PAFNum: 5, hours: [0, 0, 1, 0, 1, 0, 0] },
              { EmployeeId: 3, EmployeeName: "Richard Childs", PositionTitle: "Commical Manager", PAFNum: 17, hours: [0, 1, 2, 1, 2, 1, 0] },
              { EmployeeId: 4, EmployeeName: "Paolo Muiri", PositionTitle: "Senior Project Manager", PAFNum: 6, hours: [0, 2, 3, 2, 3, 2, 0] },
              { EmployeeId: 5, EmployeeName: "James Akkawi", PositionTitle: "Design/Technical Director", PAFNum: 4, hours: [0, 3, 4, 3, 4, 3, 0] },
              { EmployeeId: 6, EmployeeName: "Abdulaziz Alshanqiti", PositionTitle: "Administer/ Dc", PAFNum: 4, hours: [0, 4, 5, 4, 5, 4, 0] },
              { EmployeeId: 7, EmployeeName: "Khalid Ali", PositionTitle: "Junior Project Manager", PAFNum: 14, hours: [0, 5, 6, 5, 6, 5, 0] },
              { EmployeeId: 8, EmployeeName: "Preetam Deshmukh", PositionTitle: "Project control Manager", PAFNum: 20, hours: [0, 6, 7, 6, 7, 6, 0] },
              { EmployeeId: 9, EmployeeName: "Slobodan Prosenica", PositionTitle: "Design Director", PAFNum: 16, hours: [0, 7, 8, 7, 8, 7, 0] },
              { EmployeeId: 10, EmployeeName: "Dimitrios Apostolou", PositionTitle: "Design Manager (MEP)(UG)", PAFNum: 12, hours: [0, 8, 9, 8, 9, 8, 0] }
            ]
          },

          // Week 5
          {
            entries: [
              { EmployeeId: 1, EmployeeName: "Tamojit Chatterjee", PositionTitle: "Document Collector/BIM Engineer", PAFNum: 15, hours: [0, 7, 6, 5, 4, 3, 0] },
              { EmployeeId: 2, EmployeeName: "Tyrer Philip", PositionTitle: "Project Director", PAFNum: 5, hours: [0, 6, 5, 4, 3, 2, 0] },
              { EmployeeId: 3, EmployeeName: "Richard Childs", PositionTitle: "Commical Manager", PAFNum: 17, hours: [0, 5, 4, 3, 2, 1, 0] },
              { EmployeeId: 4, EmployeeName: "Paolo Muiri", PositionTitle: "Senior Project Manager", PAFNum: 6, hours: [0, 4, 3, 2, 1, 0, 0] },
              { EmployeeId: 5, EmployeeName: "James Akkawi", PositionTitle: "Design/Technical Director", PAFNum: 4, hours: [0, 3, 2, 1, 0, 0, 0] },
              { EmployeeId: 6, EmployeeName: "Abdulaziz Alshanqiti", PositionTitle: "Administer/ Dc", PAFNum: 4, hours: [0, 2, 1, 0, 0, 0, 0] },
              { EmployeeId: 7, EmployeeName: "Khalid Ali", PositionTitle: "Junior Project Manager", PAFNum: 14, hours: [0, 1, 0, 0, 0, 0, 0] },
              { EmployeeId: 8, EmployeeName: "Preetam Deshmukh", PositionTitle: "Project control Manager", PAFNum: 20, hours: [0, 0, 0, 0, 0, 0, 0] },
              { EmployeeId: 9, EmployeeName: "Slobodan Prosenica", PositionTitle: "Design Director", PAFNum: 16, hours: [0, 0, 0, 0, 0, 0, 0] },
              { EmployeeId: 10, EmployeeName: "Dimitrios Apostolou", PositionTitle: "Design Manager (MEP)(UG)", PAFNum: 12, hours: [0, 2, 2, 2, 2, 2, 2] }
            ]
          },{
            entries: [
              { EmployeeId: 1, EmployeeName: "Tamojit Chatterjee", PositionTitle: "Document Collector/BIM Engineer", PAFNum: 15, hours: [0, 0, 0, 0, 4, 3, 0] },
              { EmployeeId: 2, EmployeeName: "Tyrer Philip", PositionTitle: "Project Director", PAFNum: 5, hours: [0, 0, 0, 0, 4, 3, 0] },
              { EmployeeId: 3, EmployeeName: "Richard Childs", PositionTitle: "Commical Manager", PAFNum: 17, hours:  [0, 0, 0, 0, 4, 3, 0] },
              { EmployeeId: 4, EmployeeName: "Paolo Muiri", PositionTitle: "Senior Project Manager", PAFNum: 6, hours: [0, 0, 0, 0, 4, 3, 0] },
              { EmployeeId: 5, EmployeeName: "James Akkawi", PositionTitle: "Design/Technical Director", PAFNum: 4, hours:  [0, 0, 0, 0, 4, 3, 0] },
              { EmployeeId: 6, EmployeeName: "Abdulaziz Alshanqiti", PositionTitle: "Administer/ Dc", PAFNum: 4, hours: [0, 0, 0, 0, 4, 3, 0] },
              { EmployeeId: 7, EmployeeName: "Khalid Ali", PositionTitle: "Junior Project Manager", PAFNum: 14, hours:  [0, 0, 0, 0, 4, 3, 0] },
              { EmployeeId: 8, EmployeeName: "Preetam Deshmukh", PositionTitle: "Project control Manager", PAFNum: 20, hours:  [0, 0, 0, 0, 4, 3, 0] },
              { EmployeeId: 9, EmployeeName: "Slobodan Prosenica", PositionTitle: "Design Director", PAFNum: 16, hours: [0, 0, 0, 0, 4, 3, 0] },
              { EmployeeId: 10, EmployeeName: "Dimitrios Apostolou", PositionTitle: "Design Manager (MEP)(UG)", PAFNum: 12, hours:  [0, 0, 0, 0, 4, 3, 0] }
            ]
          }
        ]
      });

      return oModel;
    }
  };
});

