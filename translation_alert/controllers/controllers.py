# -*- coding: utf-8 -*-
# from odoo import http


# class YycyTranslationAlert(http.Controller):
#     @http.route('/yycy_translation_alert/yycy_translation_alert', auth='public')
#     def index(self, **kw):
#         return "Hello, world"

#     @http.route('/yycy_translation_alert/yycy_translation_alert/objects', auth='public')
#     def list(self, **kw):
#         return http.request.render('yycy_translation_alert.listing', {
#             'root': '/yycy_translation_alert/yycy_translation_alert',
#             'objects': http.request.env['yycy_translation_alert.yycy_translation_alert'].search([]),
#         })

#     @http.route('/yycy_translation_alert/yycy_translation_alert/objects/<model("yycy_translation_alert.yycy_translation_alert"):obj>', auth='public')
#     def object(self, obj, **kw):
#         return http.request.render('yycy_translation_alert.object', {
#             'object': obj
#         })

