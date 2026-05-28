/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"workflow-ui-module_gq/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});
