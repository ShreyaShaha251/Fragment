sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment", 
    "sap/m/MessageToast" ,
    "sap/ui/model/json/JSONModel"

], (Controller,Fragment,MessageToast,JSONModel) => {
    "use strict";

    return Controller.extend("fragments.controller.View1", {
        onInit() {     
           
        },

        onOpenDialog: async function(){
         if(!this.pDialog){
         this.pDialog = await Fragment.load({
            name: "fragments.view.fragments.ProductList",
            controller: this
         });

         this.getView().addDependent(this.pDialog);
         }
          this.pDialog.open();
        },

        onCloseDialog:function(){
            this.pDialog.close();
        },


        onProductSelect:function(oEvent){
            var oitem = oEvent.getSource();
            var oContext= oitem.getBindingContext();
            var oProduct= oContext.getObject();

            this.pDialog.close();
            
           var oDetailModel = new JSONModel(oProduct);
           this.getView().setModel(oDetailModel,"detail");
             
            }                        
    });
});