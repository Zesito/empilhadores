/*global QUnit*/

sap.ui.define([
	"com/graphicsleader/empilhadores/empilhadores/controller/Empilhadores.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Empilhadores Controller");

	QUnit.test("I should test the Empilhadores controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
