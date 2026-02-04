sap.ui.define([
    "sap/ui/core/mvc/Controller",

], (Controller) => {
    "use strict";

    return Controller.extend("radar.controller.View1", {
        onInit() {

            const oViewModel = new sap.ui.model.json.JSONModel({
                demodata: [],
                approvalData: [],


            });
            this.getView().setModel(oViewModel, "demoDataModel");



        },
        onItemSelect: function (oEvent) {
            const sText = oEvent.getParameter("item").getText();
            const oContentArea = this.byId("contentArea");
            const oTitle = this.byId("pageTitle");
            oTitle.setText(sText);


            this.byId("Table01").setVisible(false);
            this.byId("Table02").setVisible(false);
            this.byId("Table03").setVisible(false);
            this.byId("Table04").setVisible(false);
            this.byId("Table05").setVisible(false);
            this.byId("Table06").setVisible(false);
            this.byId("Table07").setVisible(false);
            this.byId("Table08").setVisible(false);
            this.byId("Table09").setVisible(false);
            this.byId("Table10").setVisible(false);
            this.byId("Table11").setVisible(false);

            if (sText === "My Request") {
                this.byId("Table01").setVisible(true);
                this.onloadmyrequest();

            }


            if (sText === "Approval Corner") {
                this.byId("Table02").setVisible(true);
                this.onloadApprovalCorner();

            }

            if (sText === "Maintain Custom User Groups") {
                this.byId("Table03").setVisible(true);
                this.onloadMaintainCustomerUserGroup();
            }
            if (sText === "Maintain Parameters") {
                this.byId("Table04").setVisible(true);
                this.onloadMaintainParameters();
            }
            if (sText === "Exclude Synch (User/Role)") {
                this.byId("Table05").setVisible(true);

                this.onloadExcludeSynchUserRole();
                // this.createExcludeSynchUserRoleTable();
            }
            if (sText === "Maintain Reason Codes") {
                this.byId("Table06").setVisible(true);
                this.onloadMaintainReasonCodes();
                // this.createMaintainReasonCodesTable();
            } if (sText === "Maintain Rule Book") {
                this.byId("Table07").setVisible(true);
                this.onloadMaintainRuleBook();

            } if (sText === "Maintain Business Process & Subprocess") {
                console.log("Maintain Business Process selected");
                this.byId("Table08").setVisible(true);
                this.onloadMaintainBusinessProcess();
            } if (sText === "T-Codes Transactions Group Mapping") {
                this.byId("Table09").setVisible(true);
                this.onloadMaintainTCodesTransactionsGroupMapping();
            } if (sText === "Books") {
                this.byId("Table10").setVisible(true);
                this.onloadBooks();
            }if( sText === "Role Level Risk Mapping") {
                this.byId("Table11").setVisible(true);
                this.onloadRoleLevelRiskMapping();
            }

        },

        onloadmyrequest: function () {
            const oDemoDataModel = this.getView().getModel("demoDataModel");
            const aDemoData = [
                { ID: 1, Name: "Request A", Status: "Open", Contact: "John Doe", Email: "john.doe@example.com", Address: "123 Main St" },
                { ID: 2, Name: "Request B", Status: "In Progress", Contact: "Jane Smith", Email: "jane.smith@example.com", Address: "456 Oak Ave" },
                { ID: 3, Name: "Request C", Status: "Closed", Contact: "Bob Johnson", Email: "bob.johnson@example.com", Address: "789 Pine Rd" },
                { ID: 4, Name: "Request D", Status: "Open", Contact: "Alice Brown", Email: "alice.brown@example.com", Address: "101 Elm St" },
                { ID: 5, Name: "Request E", Status: "In Progress", Contact: "Charlie Davis", Email: "charlie.davis@example.com", Address: "202 Maple Dr" },
                { ID: 6, Name: "Request F", Status: "Closed", Contact: "Eve Wilson", Email: "eve.wilson@example.com", Address: "303 Cedar Ln" },
                { ID: 7, Name: "Request G", Status: "Open", Contact: "Frank Thomas", Email: "frank.thomas@example.com", Address: "404 Birch St" }
            ];
            oDemoDataModel.setProperty("/demoData", aDemoData);
        },

        onloadApprovalCorner: function () {
            const Approvalcorner = this.getView().getModel("demoDataModel");
            const approvaldata = [
                { ID: 1, Name: "Request Abc", Status: "Open", Contact: "John Doe", Email: "john.doe@example.com", Address: "123 Main St" },
                { ID: 2, Name: "Request Bcd", Status: "In Progress", Contact: "Jane Smith", Email: "jane.smith@example.com", Address: "456 Oak Ave" },
                { ID: 3, Name: "Request Cdef", Status: "Closed", Contact: "Bob Johnson", Email: "bob.johnson@example.com", Address: "789 Pine Rd" },
                { ID: 4, Name: "Request Defg", Status: "Open", Contact: "Alice Brown", Email: "alice.brown@example.com", Address: "101 Elm St" },
                { ID: 5, Name: "Request Efgh", Status: "In Progress", Contact: "Charlie Davis", Email: "charlie.davis@example.com", Address: "202 Maple Dr" },
                { ID: 6, Name: "Request Fghi", Status: "Closed", Contact: "Eve Wilson", Email: "eve.wilson@example.com", Address: "303 Cedar Ln" },
                { ID: 7, Name: "Request Ghij", Status: "Open", Contact: "Frank Thomas", Email: "frank.thomas@example.com", Address: "404 Birch St" }
            ];
            Approvalcorner.setProperty("/approvalData", approvaldata);
        },


        onloadMaintainCustomerUserGroup: function () {
            const oModel = this.getOwnerComponent().getModel("customerUserGroupModel");
            this.getView().setModel(oModel, "customerUserGroupModel");

            console.log("customerUserGroupModel", oModel.getData());


            const oTable = this.getOwnerComponent().getModel("customerUserGroupTableHeaders");
            this.getView().setModel(oTable, "customerUserGroupTableHeaders");
            // console.log("customerUserGroupTableHeaders", oTable.getData());
        },
        onloadMaintainParameters: function () {
            const oModel = this.getOwnerComponent().getModel("maintainParametersModel");
            this.getView().setModel(oModel, "maintainParametersModel");

            console.log("maintainParametersModel", oModel.getData());
        },



        onloadExcludeSynchUserRole: function () {

            const oDataModel = this.getOwnerComponent()
                .getModel("excludeSynchUserRoleModel");

            const oHeaderModel = this.getOwnerComponent()
                .getModel("ExcludeSynchUserRoleTableHeadersmodel");

            if (!oDataModel || !oHeaderModel) {
                console.error("Models missing", {
                    dataModel: !!oDataModel,
                    headerModel: !!oHeaderModel
                });
                return;
            }

            this.getView().setModel(oDataModel, "excludeSynchUserRoleModel");
            this.getView().setModel(oHeaderModel, "ExcludeSynchUserRoleTableHeadersmodel");

            this.createDynamicUiTable({
                containerId: "Table05",
                dataModelName: "excludeSynchUserRoleModel",
                headerModelName: "ExcludeSynchUserRoleTableHeadersmodel",
                headerPath: "/ExcludeSynchUserRoleTableHeadersmodel",
                dataPath: "/excludeSynchUserRole"
            });

        },

        createDynamicUiTable: function (mConfig) {

            const oContainer = this.byId(mConfig.containerId);
            if (!oContainer) return;

            const oDataModel = this.getView().getModel(mConfig.dataModelName);
            const oHeaderModel = this.getView().getModel(mConfig.headerModelName);

            // if (!oDataModel || !oHeaderModel) {
            //     console.error("Model missing", mConfig);
            //     return;
            // }

            const oHeaderConfig = oHeaderModel.getProperty(mConfig.headerPath);
            const aColumns = oHeaderConfig.columns;

            // Remove only old table (keep toolbar)
            oContainer.getItems().forEach(item => {
                if (item instanceof sap.m.ScrollContainer) {
                    oContainer.removeItem(item);
                }
            });

            // Create sap.ui.table.Table
            const oTable = new sap.ui.table.Table({
                visibleRowCount: 10,
                selectionMode: sap.ui.table.SelectionMode.MultiToggle,
                navigationMode: sap.ui.table.NavigationMode.Paginator,
                enableColumnReordering: true,
                width: "100%"
            });

            oTable.setModel(oDataModel, mConfig.dataModelName);

            // Dynamic columns
            aColumns.forEach(oCol => {

                const sBinding = mConfig.dataModelName
                    ? `${mConfig.dataModelName}>${oCol.path}`
                    : oCol.path;

                oTable.addColumn(
                    new sap.ui.table.Column({
                        label: new sap.m.Label({ text: oCol.header }),
                        template: new sap.m.Text({
                            text: `{${sBinding}}`
                        }),
                        sortProperty: oCol.path,
                        filterProperty: oCol.path,
                        width: oCol.size || "auto"
                    })
                );
            });

            // Bind rows
            oTable.bindRows(
                mConfig.dataModelName
                    ? `${mConfig.dataModelName}>${mConfig.dataPath}`
                    : mConfig.dataPath
            );


            const oScroll = new sap.m.ScrollContainer({
                height: "500px",
                vertical: true,
                horizontal: true,
                content: [oTable]
            });

            oContainer.addItem(oScroll);

            console.log("Dynamic table created:", mConfig.containerId);
        },

        onloadMaintainReasonCodes: function () {
            const oDataModel = this.getOwnerComponent().getModel("maintainReasonCodesModel");
            const oHeaderModel = this.getOwnerComponent().getModel("MaintainReasonCodesTableHeadersmodel");

            if (!oDataModel || !oHeaderModel) {
                console.error("Models missing", {
                    dataModel: !!oDataModel,
                    headerModel: !!oHeaderModel
                });
                return;
            }
            this.getView().setModel(oDataModel, "maintainReasonCodesModel");
            this.getView().setModel(oHeaderModel, "MaintainReasonCodesTableHeadersmodel");

            console.log("maintainReasonCodesModel", oDataModel.getData());
            this.createDynamicUiTable({
                containerId: "Table06",
                dataModelName: "maintainReasonCodesModel",
                headerModelName: "MaintainReasonCodesTableHeadersmodel",
                headerPath: "/MaintainReasonCodesTable",
                dataPath: "/MaintainReasonCodes"
            });

        },

        onloadMaintainRuleBook: function () {
            const oDataModel = this.getOwnerComponent().getModel("maintainRuleBookModel");


            const oHeaderModel = this.getOwnerComponent().getModel("MaintainRuleBookTableHeadersmodel");

            if (!oDataModel || !oHeaderModel) {
                console.error("Models missing", {
                    dataModel: !!oDataModel,
                    headerModel: !!oHeaderModel
                });
                return;
            }
            this.getView().setModel(oHeaderModel, "MaintainRuleBookTableHeadersmodel");
            this.getView().setModel(oDataModel, "maintainRuleBookModel");

            console.log("maintainRuleBookModel", oDataModel.getData());

            this.createDynamicUiTable({
                containerId: "Table07",
                dataModelName: "maintainRuleBookModel",
                headerModelName: "MaintainRuleBookTableHeadersmodel",
                headerPath: "/maintainRuleBookHeader",
                dataPath: "/maintainRuleBook"
            });
        },
        onloadMaintainBusinessProcess: function () {
            const oDataModel = this.getOwnerComponent().getModel("maintainBusinessProcessModel");
            const oHeaderModel = this.getOwnerComponent().getModel("MaintainBusinessProcessTableHeadersmodel");

            if (!oDataModel || !oHeaderModel) {
                console.error("Models missing", {
                    dataModel: !!oDataModel,
                    headerModel: !!oHeaderModel
                });
                return;
            }
            this.getView().setModel(oDataModel, "maintainBusinessProcessModel");
            this.getView().setModel(oHeaderModel, "MaintainBusinessProcessTableHeadersmodel");

            console.log("maintainBusinessProcessModel", oDataModel.getData());

            this.createDynamicUiTable({
                containerId: "Table08",
                dataModelName: "maintainBusinessProcessModel",
                headerModelName: "MaintainBusinessProcessTableHeadersmodel",
                headerPath: "/MaintainBusinessProcessTableHeaders",
                dataPath: "/maintainBusinessProcess"
            });

        },
        onloadMaintainTCodesTransactionsGroupMapping: function () {
            const oDataModel = this.getOwnerComponent().getModel("tCodesTransactionsGroupMappingModel");
            const oHeaderModel = this.getOwnerComponent().getModel("TCodesTransactionsGroupMappingTableHeadersmodel");

            if (!oDataModel || !oHeaderModel) {
                console.error("Models missing", {
                    dataModel: !!oDataModel,
                    headerModel: !!oHeaderModel
                });
                return;
            }
            this.getView().setModel(oDataModel, "tCodesTransactionsGroupMappingModel");
            this.getView().setModel(oHeaderModel, "TCodesTransactionsGroupMappingTableHeadersmodel");

            console.log("tCodesTransactionsGroupMappingModel", oDataModel.getData());

            this.createDynamicUiTable({
                containerId: "Table09",
                dataModelName: "tCodesTransactionsGroupMappingModel",
                headerModelName: "TCodesTransactionsGroupMappingTableHeadersmodel",
                headerPath: "/TCodesTransactionsGroupMappingTableHeaders",
                dataPath: "/tCodesTransactionsGroupMapping"
            });

        },

        onloadBooks: function () {

            const oHeaderModel = this.getOwnerComponent().getModel("bookheadermodel");

            this.getView().setModel(oHeaderModel, "bookheadermodel");

            this.createDynamicUiTable({
                containerId: "Table10",
                dataModelName: "",
                headerModelName: "bookheadermodel",
                headerPath: "/bookheader",
                dataPath: "/Books"
            });
        },
        onloadRoleLevelRiskMapping: function () {

            const oHeaderModel = this.getOwnerComponent().getModel("roleLevelRiskMappingHeaderModel");

            this.getView().setModel(oHeaderModel, "roleLevelRiskMappingHeaderModel");

            this.createDynamicUiTable({
                containerId: "Table11",
                dataModelName: "",
                headerModelName: "roleLevelRiskMappingHeaderModel",
                headerPath: "/roleLevelRiskMappingHeader",
                dataPath: "/RoleLevelRiskMapping"
            });
        }






    });
});