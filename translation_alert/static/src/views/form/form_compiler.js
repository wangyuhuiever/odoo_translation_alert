/** @odoo-module **/
import { patch } from "@web/core/utils/patch";
import { FormCompiler } from "@web/views/form/form_compiler";
import {
    append,
    combineAttributes,
    createElement,
    createTextNode,
    getTag,
} from "@web/core/utils/xml";
import { localization } from "@web/core/l10n/localization";

patch(FormCompiler.prototype, {
    compileForm(el, params) {
        const form = super.compileForm(el, params);
        if (localization.multiLang) {
            const statusBar = form.querySelector(".o_form_statusbar");
            const translateAlert = createElement("t", {
                "t-if": "__comp__.props.translateAlert",
                "t-call": "web.TranslateAlert",
                "t-call-context": "__comp__",
            });
            if (statusBar) {
                statusBar.parentElement.insertBefore(translateAlert, statusBar.nextSibling);
            } else if (form.querySelector(".o_form_sheet_bg")) {
                form.querySelector(".o_form_sheet_bg").prepend(translateAlert);
            } else {
                form.prepend(translateAlert);
            }
        }
        return form
    }
})