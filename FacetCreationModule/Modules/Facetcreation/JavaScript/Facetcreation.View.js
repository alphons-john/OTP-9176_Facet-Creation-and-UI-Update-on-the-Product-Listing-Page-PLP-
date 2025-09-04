// @module JJ.FacetCreationModule.Facetcreation
define('JJ.FacetCreationModule.Facetcreation.View'
,	[
	'jj_facetcreationmodule_facetcreation.tpl'
	
	,	'JJ.FacetCreationModule.Facetcreation.SS2Model'
	
	,	'Backbone'
    ]
, function (
	jj_facetcreationmodule_facetcreation_tpl
	
	,	FacetcreationSS2Model
	
	,	Backbone
)
{
    'use strict';

	// @class JJ.FacetCreationModule.Facetcreation.View @extends Backbone.View
	return Backbone.View.extend({

		template: jj_facetcreationmodule_facetcreation_tpl

	,	initialize: function (options) {

			/*  Uncomment to test backend communication with an example service
				(you'll need to deploy and activate the extension first)
			*/

			// this.model = new FacetcreationModel();
			// var self = this;
         	// this.model.fetch().done(function(result) {
			// 	self.message = result.message;
			// 	self.render();
      		// });
		}

	,	events: {
		}

	,	bindings: {
		}

	, 	childViews: {

		}

		//@method getContext @return JJ.FacetCreationModule.Facetcreation.View.Context
	,	getContext: function getContext()
		{
			//@class JJ.FacetCreationModule.Facetcreation.View.Context
			this.message = this.message || 'Hello World!!'
			return {
				message: this.message
			};
		}
	});
});
