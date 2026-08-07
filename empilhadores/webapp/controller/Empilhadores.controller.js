sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/Token"
], (Controller, JSONModel, Token) => {
    "use strict";

    return Controller.extend("com.graphicsleader.empilhadores.empilhadores.controller.Empilhadores", {
        onInit() {
            if (!this.getView().getModel("filterModel")) {
                const oFilterModel = new JSONModel({
                    expanded: true,
                    ordem: "",
                    material: "",
                    dataInicioDe: null,
                    dataInicioAte: null,
                    horaInicio: null,
                    estado: "",
                    centrosTrabalho: [],
                    dataPlaneamentoDe: null,
                    dataPlaneamentoAte: null,
                    aprovisionado: false
                });
                this.getView().setModel(oFilterModel, "filterModel");
            }

            // Garante que nenhuma ordem começa expandida, independentemente do mock
            const oOrdensModel = this.getView().getModel("ordens");
            if (oOrdensModel) {
                if (oOrdensModel.getData().Ordens) {
                    this._resetOrdensExpanded(oOrdensModel);
                } else {
                    // Se o model ainda não carregou os dados (ex: JSONModel assíncrono), espera o evento
                    oOrdensModel.attachRequestCompleted(() => {
                        this._resetOrdensExpanded(oOrdensModel);
                    });
                }
            }
        },

        _resetOrdensExpanded: function (oOrdensModel) {
            const oData = oOrdensModel.getData();
            if (oData && Array.isArray(oData.Ordens)) {
                oData.Ordens.forEach((oOrdem) => {
                    oOrdem.expanded = false;
                });
                oOrdensModel.setData(oData);
            }
        },

        onToggleFiltros: function () {
            const oFilterModel = this.getView().getModel("filterModel");
            const bExpanded = oFilterModel.getProperty("/expanded");
            oFilterModel.setProperty("/expanded", !bExpanded);

            const oLink = this.byId("lnkOcultarFiltros");
            oLink.setText(bExpanded ? "Mostrar barra de filtros" : "Ocultar barra de filtros");
        },

        onCentroTrabalhoTokenUpdate: function (oEvent) {
            const oMultiInput = oEvent.getSource();

            setTimeout(() => {
                const aTokens = oMultiInput.getTokens().map((oToken) => ({
                    key: oToken.getKey(),
                    text: oToken.getText()
                }));

                const oFilterModel = this.getView().getModel("filterModel");
                oFilterModel.setProperty("/centrosTrabalho", aTokens);
            }, 0);
        },

        onToggleDetail: function (oEvent) {
            const oContext = oEvent.getSource().getBindingContext("ordens");
            const bExpanded = oContext.getProperty("expanded");
            oContext.getModel().setProperty(oContext.getPath() + "/expanded", !bExpanded);
        }
    });
});