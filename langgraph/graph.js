const {

    StateGraph,

    START,

    END

} = require("@langchain/langgraph");

const GraphState=require("./state");

const supervisorNode=require("./nodes/supervisorNode");

const refundNode=require("./nodes/refundNode");

const shippingNode=require("./nodes/shippingNode");

const faqNode=require("./nodes/faqNode");

const pricingNode=require("./nodes/pricingNode");

const warrantyNode=require("./nodes/warrantyNode");

const productNode=require("./nodes/productNode");

const escalationNode=require("./nodes/escalationNode");

const responseNode=require("./nodes/responseNode");

const routeAgent=require("./router");

const graph=new StateGraph(GraphState)

.addNode("supervisor",supervisorNode)

.addNode("refund",refundNode)

.addNode("shipping",shippingNode)

.addNode("faq",faqNode)

.addNode("pricing",pricingNode)

.addNode("warranty",warrantyNode)

.addNode("product",productNode)

.addNode("escalation",escalationNode)

.addNode("response",responseNode)

.addEdge(START,"supervisor")

.addConditionalEdges(

    "supervisor",

    routeAgent,

    {

        refund:"refund",

        shipping:"shipping",

        faq:"faq",

        pricing:"pricing",

        warranty:"warranty",

        product:"product",

        escalation:"escalation"

    }

)

.addEdge("refund","response")

.addEdge("shipping","response")

.addEdge("faq","response")

.addEdge("pricing","response")

.addEdge("warranty","response")

.addEdge("product","response")

.addEdge("escalation","response")

.addEdge("response",END)

.compile();

module.exports=graph;