/*global QUnit*/

sap.ui.define([
	"timesheetproject/controller/TimeSheet.controller"
], function (Controller) {
	"use strict";

	QUnit.module("TimeSheet Controller");

	QUnit.test("I should test the TimeSheet controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
