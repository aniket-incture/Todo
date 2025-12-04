sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"todolist/test/integration/pages/TodosList",
	"todolist/test/integration/pages/TodosObjectPage"
], function (JourneyRunner, TodosList, TodosObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('todolist') + '/test/flpSandbox.html#todolist-tile',
        pages: {
			onTheTodosList: TodosList,
			onTheTodosObjectPage: TodosObjectPage
        },
        async: true
    });

    return runner;
});

