sap.ui.controller("cross.fnd.fiori.inbox.ZCA_MY_INBOXExtension.view.S3Custom", {

	/**
	 * Called when a controller is instantiated and its View controls (if available) are already created.
	 * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
	 * @memberOf cross.fnd.fiori.inbox.ZCA_MY_INBOXExtension.view.S3Custom
	 */
	//	onInit: function() {
	//
	//	},

	extHookChangeFooterButtons: function (oButtonList) {
		//oButtonList.aButtonList.getIdForLabel()("XBUT_FORWARD").setVisible(false);
		/*var sTaskDefinitionId = this.getView().getBindingContext().getProperty("TaskDefinitionID");
		if(sTaskDefinitionId === "TS20000166") {
		    oButtonList.aButtonList.splice(4,1)	;
		}*/
		try {
			for (var i = 0; i < oButtonList.aButtonList.length; i++) {
				var btnTxt = oButtonList.aButtonList[i].sI18nBtnTxt;
				if (btnTxt === "XBUT_FORWARD") {
					oButtonList.aButtonList.splice(i, 1);
				}
			}
		} catch (e) {}

	},

	/**
	 * Similar to onAfterRendering, but this hook is invoked before the controller's View is re-rendered
	 * (NOT before the first rendering! onInit() is used for that one!).
	 * @memberOf cross.fnd.fiori.inbox.ZCA_MY_INBOXExtension.view.S3Custom
	 */
	//	onBeforeRendering: function() {
	//
	//	},

	/**
	 * Called when the View has been rendered (so its HTML is part of the document). Post-rendering manipulations of the HTML could be done here.
	 * This hook is the same one that SAPUI5 controls get after being rendered.
	 * @memberOf cross.fnd.fiori.inbox.ZCA_MY_INBOXExtension.view.S3Custom
	 */
	//	onAfterRendering: function() {
	//
	//	},

	/**
	 * Called when the Controller is destroyed. Use this one to free resources and finalize activities.
	 * @memberOf cross.fnd.fiori.inbox.ZCA_MY_INBOXExtension.view.S3Custom
	 */
	//	onExit: function() {
	//
	//	},

	//	onTaskCollectionFailed: function() {
	//
	//	}
	//	onShowReleaseLoaderOnInfoTab: function(c, e, v) {
	//
	//	}
	//	onShowReleaseLoader: function(c, e, v) {
	//
	//	}
	//	createGenericAttachmentComponent: function(v) {
	//
	//	}
	//	createGenericCommentsComponent: function(v) {
	//
	//	}
	//	handleNavToDetail: function(e) {
	//
	//	}
	//	fnPerpareToRefreshData: function(c, i, s) {
	//
	//	}
	//	fnIsTaskInstanceAllowed: function(i, d) {
	//
	//	}
	//	fnGetUploadUrl: function(c) {
	//
	//	}
	//	fnCreateAttachmentHandle: function(c) {
	//
	//	}
	//	fnRenderComponent: function(c) {
	//
	//	}
	//	fnParseComponentParameters: function(r) {
	//
	//	}
	//	fnCloneTaskModel: function(t) {
	//
	//	}
	//	fnShowHideDetailScrollBar: function(s) {
	//
	//	}
	//	switchToOutbox: function() {
	//
	//	}
	//	_updateDetailModel: function(i, m) {
	//
	//	}
	//	refreshData: function(r, d) {
	//
	//	}
	//	fnHandleIntentValidationAndNavigation: function(U, d, D, i, r, s) {
	//
	//	}
	//	fnHandleIntentNavigation: function(u, p, e, r, E, U, R, s) {
	//
	//	}
	//	fnRenderIntentBasedApp: function(p, U, r, s) {
	//
	//	}
	//	updateTask: function(S, T) {
	//
	//	}
	//	getDescription: function(S, T) {
	//
	//	}
	//	_setScaffoldingExtension: function(s) {
	//
	//	}
	//	_getScaffoldingExtension: function() {
	//
	//	}
	//	isMainScreen: function() {
	//
	//	}
	//	setShowFooter: function(s) {
	//
	//	}
	//	setShowNavButton: function(s, n) {
	//
	//	}
	//	onNavButtonPress: function(e) {
	//
	//	}
	//	fnGetTaskModelClone: function(r) {
	//
	//	}
	//	fnCreateURLParameters: function(d) {
	//
	//	}
	//	fnValidateDecisionOptionsAndCreatButtons: function(d, i, D, U, s) {
	//
	//	}
	//	fnDelegateTaskRefresh: function() {
	//
	//	}
	//	fnNavigateToApp: function(p, e) {
	//
	//	}
	//	_resetCountandDescription: function() {
	//
	//	}
	//	fnViewTaskInDefaultView: function(U, r, s) {
	//
	//	}
	//	fnGetDetailsForSelectedTask: function(U, r, s) {
	//
	//	}
	//	clearCustomAttributes: function() {
	//
	//	}
	//	onAttachmentChange: function(e) {
	//
	//	}
	//	onAttachmentUploadComplete: function(e) {
	//
	//	}
	//	onAttachmentDeleted: function(e) {
	//
	//	}
	//	getXsrfToken: function() {
	//
	//	}
	//	onFileUploadFailed: function(e) {
	//
	//	}
	//	addShareOnJamAndEmail: function(b) {
	//
	//	}
	//	_getDescriptionForShare: function(d) {
	//
	//	}
	//	_getDescriptionForShareInMail: function(d) {
	//
	//	}
	//	getJamSettings: function() {
	//
	//	}
	//	getJamDescription: function() {
	//
	//	}
	//	getMailSubject: function() {
	//
	//	}
	//	getMailBody: function() {
	//
	//	}
	//	_getIntentParam: function(p) {
	//
	//	}
	//	_getIntentWithOutParam: function(p) {
	//
	//	}
	//	_getTrimmedString: function(t) {
	//
	//	}
	//	_handleItemRemoved: function(e) {
	//
	//	}
	//	_handleDetailRefresh: function(e) {
	//
	//	}
	//	_updateHeaderTitle: function(d) {
	//
	//	}
	//	_isTaskConfirmable: function(i) {
	//
	//	}
	//	createDecisionButtons: function(d, u, o) {
	//
	//	}
	//	startForwardFilter: function(l, q) {
	//
	//	}
	//	closeForwardPopUp: function(r) {
	//
	//	}
	//	onForwardPopUp: function() {
	//
	//	}
	//	_isOpenModeSupported: function(r) {
	//
	//	}
	//	_isOpenModeEmpty: function(r) {
	//
	//	}
	//	_getParsedParamsForIntent: function(u) {
	//
	//	}
	//	_PotentialOwnersSuccess: function(r) {
	//
	//	}
	//	showResubmitPopUp: function() {
	//
	//	}
	//	handleResubmitPopOverOk: function(e) {
	//
	//	}
	//	showEmployeeCard: function(o, c, s) {
	//
	//	}
	//	onEmployeeLaunchTask: function(e) {
	//
	//	}
	//	onEmployeeLaunchCommentSender: function(c, e, E) {
	//
	//	}
	//	handleLogNavigation: function(e) {
	//
	//	}
	//	onEmployeeLaunchCommentIcon: function(e) {
	//
	//	}
	//	onAttachmentShow: function(e) {
	//
	//	}
	//	showDecisionDialog: function(f, d, s) {
	//
	//	}
	//	fnOnNavBackFromLogDescription: function(e) {
	//
	//	}
	//	showConfirmationDialog: function(f, i) {
	//
	//	}
	//	onCommentPost: function(c, e, E) {
	//
	//	}
	//	sendAction: function(f, d, n) {
	//
	//	}
	//	refreshHeaderFooterOptions: function() {
	//
	//	}
	//	fnNavBackToTableVw: function() {
	//
	//	}
	//	fnOnNavBackInMobile: function() {
	//
	//	}
	//	checkStatusAndOpenTaskUI: function() {
	//
	//	}
	//	openTaskUI: function() {
	//
	//	}
	//	fnEmbedApplicationInDetailView: function(p) {
	//
	//	}
	//	updateToggleButtonState: function(e) {
	//
	//	}
	//	onLogBtnPress: function(e) {
	//
	//	}
	//	setShowMainContent: function() {
	//
	//	}
	//	setShowSideContent: function(e) {
	//
	//	}
	//	createLogs: function(k) {
	//
	//	}
	//	createWorkflowLogTimeLine: function() {
	//
	//	}
	//	onLogTabSelect: function(c) {
	//
	//	}
	//	fnFetchDataOnLogTabSelect: function(n) {
	//
	//	}
	//	onTabSelect: function(c) {
	//
	//	}
	//	fnDelegateCommentsCreation: function() {
	//
	//	}
	//	fnDelegateAttachmentsCreation: function() {
	//
	//	}
	//	createTimeLine: function() {
	//
	//	}
	//	fnSetIconForCommentsFeedInput: function() {
	//
	//	}
	//	fnCountUpdater: function(k, s, i) {
	//
	//	}
	//	fnHandleNoTextCreation: function(e) {
	//
	//	}
	//	fnClearCachedData: function() {
	//
	//	}
	//	fnFetchDataOnTabSelect: function(n) {
	//
	//	}
	//	fnUpdateDataAfterFetchComplete: function(m, d, n, a) {
	//
	//	}
	//	_getIconTabControl: function(n) {
	//
	//	}
	//	fnFetchObjectLinks: function() {
	//
	//	}
	//	onSupportInfoOpenEvent: function(c, e, s) {
	//
	//	}
	//	addAction: function(a, f) {
	//
	//	}
	//	removeAction: function(a) {
	//
	//	}
	//	disableAction: function(a) {
	//
	//	}
	//	disableAllActions: function() {
	//
	//	}
	//	enableAction: function(a) {
	//
	//	}
	//	enableAllActions: function() {
	//
	//	}
	_createCustomAttributesElements: function (d, c) {
			var fieldsToExclude = ["PO", "PR"];
			var isPOPR = false;
			var C = this.getView().byId("customAttributesContainer");
			var a = this.aCA;
			for (var i = 0; i < c.length; i++) {
				var A = c[i].Name;
				var l = c[i].Type;
				var D = c[i].Label;
				var o;
				var s = true;
				if ((A.toLowerCase() === this.sCustomTaskTitleAttribute.toLowerCase() || A.toLowerCase() === this.sCustomNumberValueAttribute.toLowerCase() ||
						A.toLowerCase() === this.sCustomNumberUnitValueAttribute.toLowerCase() || A.toLowerCase() === this.sCustomObjectAttributeValue.toLowerCase()
					)) {
					s = false;
				}
				if (s) {
					if (A && l && D) {
						for (var j = 0; j < d.CustomAttributeData.length; j++) {
							if (this._getShowAdditionalAttributes() === true) {
								o = this.getView().getModel().getProperty("/" + d.CustomAttributeData[j]);
							} else {
								o = d.CustomAttributeData[j];
							}
							if (o.Name === A) {
								var n = new sap.ui.layout.form.FormElement("", {});
								n.setLayoutData(new sap.ui.layout.ResponsiveFlowLayoutData("", {
									linebreak: true,
									margin: false
								}));
								var L = new sap.m.Label("", {
									text: D
								});
								L.setLayoutData(new sap.ui.layout.ResponsiveFlowLayoutData("", {
									weight: 3,
									minWidth: 192
								}));
								n.setLabel(L);
								var v = cross.fnd.fiori.inbox.Conversions.fnCustomAttributeTypeFormatter(o.Value, l);
								var t = new sap.m.Text("", {
									text: v
								});
								t.setLayoutData(new sap.ui.layout.ResponsiveFlowLayoutData("", {
									weight: 5
								}));
								/* RTR 7731 changes */
								//if(!isPOPR && fieldsToExclude.includes(o.Name)) {
								if (!isPOPR && fieldsToExclude.indexOf(o.Name) > -1) {
									isPOPR = true;
								}
								if (isPOPR) {
									n.addField(t);
									C.addFormElement(n);
									a.push(n);
								}
								/* RTR 7731 changes */
								break;
							}
						}
					}
				}
			}
			this.byId("DescriptionContent").rerender();

		}
		//	_createCustomAttributesOnDataLoaded: function(c) {
		//
		//	}
		//	_getUploadCollectionControl: function() {
		//
		//	}
		//	_setBusyIncdicatorOnDetailControls: function(c, s) {
		//
		//	}
		//	_processCustomAttributesData: function(i) {
		//
		//	}
		//	_getShowAdditionalAttributes: function() {
		//
		//	}
		//	createCalendarEvent: function() {
		//
		//	}
		//	_getActionHelper: function() {
		//
		//	}

});