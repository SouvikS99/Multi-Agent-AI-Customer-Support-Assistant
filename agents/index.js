const faqAgent = require("./faqAgent");
const refundAgent = require("./refundAgent");
const shippingAgent = require("./shippingAgent");
const pricingAgent = require("./pricingAgent");
const warrantyAgent = require("./warrantyAgent");
const productAgent = require("./productAgent");
const escalationAgent = require("./escalationAgent");

module.exports = {

    faq: faqAgent,

    refund: refundAgent,

    shipping: shippingAgent,

    pricing: pricingAgent,

    warranty: warrantyAgent,

    product: productAgent,

    escalation: escalationAgent

};