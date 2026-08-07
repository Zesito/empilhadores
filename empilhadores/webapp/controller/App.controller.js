sap.ui.define([
  "sap/ui/core/mvc/Controller"
], (BaseController) => {
  "use strict";

  return BaseController.extend("com.graphicsleader.empilhadores.empilhadores.controller.App", {
      onInit: function () {
        const oModel = this.getView().getModel("ordens");
          },
  });
});