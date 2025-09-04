
function service(request, response)
{
	'use strict';
	try 
	{
		require('JJ.FacetCreationModule.Facetcreation.ServiceController').handle(request, response);
	} 
	catch(ex)
	{
		console.log('JJ.FacetCreationModule.Facetcreation.ServiceController ', ex);
		var controller = require('ServiceController');
		controller.response = response;
		controller.request = request;
		controller.sendError(ex);
	}
}