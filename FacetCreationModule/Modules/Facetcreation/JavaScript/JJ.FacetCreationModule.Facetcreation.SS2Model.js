// Model.js
// -----------------------
// @module Case
define("JJ.FacetCreationModule.Facetcreation.SS2Model", ["Backbone", "Utils"], function(
    Backbone,
    Utils
) {
    "use strict";

    // @class Case.Fields.Model @extends Backbone.Model
    return Backbone.Model.extend({
        //@property {String} urlRoot
        urlRoot: Utils.getAbsoluteUrl(
            getExtensionAssetsPath(
                "Modules/Facetcreation/SuiteScript2/Facetcreation.Service.ss"
            ),
            true
        )
});
});
