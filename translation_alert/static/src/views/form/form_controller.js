/** @odoo-module **/
import { patch } from "@web/core/utils/patch";
import { FormController } from "@web/views/form/form_controller";
import { localization } from "@web/core/l10n/localization";
import { Component, onRendered, onWillStart, useEffect, toRaw, useRef, useState } from "@odoo/owl";
import { useSetupView } from "@web/views/view_hook";

patch(FormController.prototype, {
    setup() {
        super.setup(...arguments);
        const state = this.props.state || {};
        const { fieldsToTranslate } = state;
        this.fieldsToTranslate = useState(fieldsToTranslate || {});

        const rootRef = useRef("root");
        const activeNotebookPages = { ...state.activeNotebookPages };

        useSetupView({
            rootRef,
            beforeLeave: () => this.beforeLeave(),
            beforeUnload: (ev) => this.beforeUnload(ev),
            getLocalState: () => {
                // TODO: export the whole model?
                return {
                    activeNotebookPages: !this.model.root.isNew ? activeNotebookPages : {},
                    resId: this.model.root.resId,
                    fieldsToTranslate: toRaw(this.fieldsToTranslate),
                };
            },
        });
    },

    async save(params) {
        const record = this.model.root;
        // Before we save, we gather dirty translate fields data. It needs to be done before the
        // save as nothing will be dirty after. It is why there is a compute part and a show part.
        const dirtyTranslatableFields = localization.multiLang
            ? Object.values(record.model.config.fields).filter((f) => f.translate && f.name in record._changes)
            : [];
        if (dirtyTranslatableFields.length) {
            const { resId } = record;
            this.fieldsToTranslate[resId] = new Set([
                ...toRaw(this.fieldsToTranslate[resId] || []),
                ...dirtyTranslatableFields,
            ]);
        }
        const res = super.save(params)
        // After we saved, we show the previously computed data in the alert (if there is any).
        // It needs to be done after the save because if we were in record creation, the resId
        // changed from false to a number. So it first needs to update the computed data to the new id.
        if (this.fieldsToTranslate.false) {
            this.fieldsToTranslate[record.resId] = this.fieldsToTranslate.false;
            delete this.fieldsToTranslate.false;
        }
        return res
    },

    get translateAlert() {
        const { resId } = this.model.root;
        if (!this.fieldsToTranslate[resId]) {
            return null;
        }

        return {
            fields: this.fieldsToTranslate[resId],
            close: () => {
                delete this.fieldsToTranslate[resId];
            },
        };
    }

});
