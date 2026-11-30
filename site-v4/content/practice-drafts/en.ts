import type { PracticeDraft } from "./types";

export const englishPracticeDrafts: Record<string, PracticeDraft> = {
  "criminal-law": {
    title: "Criminal law in Victoria | Charges and court appearances",
    description: "Understand what a criminal charge, court summons or bail notice can mean in Victoria, and what information to have ready when seeking advice.",
    introduction: "If police have laid a charge or asked you to attend an interview, the paperwork and the timing matter. A charge sheet or summons can help identify the allegation, the court and what is expected next.",
    situations: ["Police have contacted you about an interview.", "You have received a charge sheet or court summons.", "You are unsure what a bail condition requires."],
    questions: [
      { question: "Are all charges dealt with in the same court?", answer: "The type and seriousness of the charge affect where and how it is heard. Check the court named on the notice and keep a copy of the documents you received." },
      { question: "What should I have ready for an initial discussion?", answer: "Bring any charge sheet, summons or bail paperwork, the court date and a short timeline. Flag any imminent appearance or question about a bail condition." },
    ],
  },
  "civil-law": {
    title: "Civil disputes in Victoria | Contracts, debts and claims",
    description: "Explore common Victorian civil disputes involving unpaid debts, broken agreements and property damage, and understand the role of courts and tribunals.",
    introduction: "Civil disputes often start with an unpaid account, a broken agreement or damage to property. The agreement, the evidence and the outcome you want help determine how the dispute might be resolved.",
    situations: ["A customer has not paid a disputed invoice.", "A party has stopped performing a written agreement.", "You have received a letter of demand or documents commencing a claim."],
    questions: [
      { question: "Does every civil dispute go to court?", answer: "Negotiation or mediation may be suitable. A court or tribunal may be available depending on the kind of dispute and the remedy sought." },
      { question: "Which records help explain a payment dispute?", answer: "Collect the agreement, invoices, proof of payment or delivery and any messages about changes to the work. Identify which amounts and dates are disputed." },
    ],
  },
  "property-law": {
    title: "Victorian property law | Contracts, titles and settlement",
    description: "Find out what to look for in a Victorian property contract, why title details matter and what happens at settlement.",
    introduction: "Buying or selling property in Victoria involves more than agreeing on the price. Contract terms, title information and the documents needed to transfer ownership can all affect the transaction.",
    situations: ["You have been given a sale contract and a vendor statement before signing.", "You plan to buy with another person and are considering how to hold title.", "A title issue or contract condition has surfaced before settlement."],
    questions: [
      { question: "What is a vendor statement?", answer: "The vendor statement, often called a Section 32 statement, contains disclosures about the property. Read it alongside the sale contract, which sets out the terms of the transaction." },
      { question: "What happens at settlement?", answer: "The balance of the price is dealt with and the documents needed to transfer the property are exchanged or processed. Registration updates the land register." },
    ],
  },
  "immigration-law": {
    title: "Australian immigration law | Visas and decision review",
    description: "Understand common Australian visa situations, including requests for information, refusals and when a migration decision may be reviewable.",
    introduction: "A visa enquiry turns on the visa pathway, the person's circumstances and the documents or notices already issued. Read correspondence from the Department of Home Affairs carefully, particularly if it sets a response date.",
    situations: ["You are considering a visa pathway and want to understand the evidence involved.", "Home Affairs has requested more information.", "You have received a visa refusal or cancellation notice."],
    questions: [
      { question: "Can every visa refusal be reviewed?", answer: "Only some decisions can be reviewed by the Administrative Review Tribunal. The decision notice is a starting point for checking review rights and any applicable deadline." },
      { question: "What records are useful when discussing a notice?", answer: "Keep the complete notice, the application and attachments, earlier visa decisions and any correspondence showing when the notice was received." },
    ],
  },
  "family-law": {
    title: "Family and divorce law | Parenting and finances after separation",
    description: "Understand how divorce, parenting arrangements and property or financial matters fit together after separation in Australia.",
    introduction: "Separation can raise several questions at once, from where children will live to how bills and shared assets will be handled. Parenting, divorce and financial arrangements are distinct issues and may need separate steps.",
    situations: ["You are working out where children will live or how time will be shared.", "You need to understand assets, debts or superannuation after separation.", "You want to understand the divorce process or how an agreement might be formalised."],
    questions: [
      { question: "Does a divorce also settle property and parenting?", answer: "Divorce ends the marriage. It does not itself determine parenting arrangements or how property is divided. Those issues are dealt with separately." },
      { question: "What information helps start a discussion about finances?", answer: "Prepare a snapshot of assets, debts, income and superannuation, including items held individually. Note any arrangement already made and any immediate concerns." },
    ],
  },
  "wills-and-estates": {
    title: "Victorian wills and estates | Executors and probate",
    description: "Learn when to review a will, what an executor does and how probate or administration may be relevant to a Victorian estate.",
    introduction: "Making a will and administering an estate are different tasks. A will records intentions for an estate. After a death, the person dealing with the estate may need to establish their authority before handling assets.",
    situations: ["Your family, assets or choice of executor have changed.", "You have been named executor and are unsure where to start.", "A family member died and you cannot locate a will."],
    questions: [
      { question: "What is probate?", answer: "A grant of probate recognises the will and confirms the executor's authority to administer the estate. Whether a grant is needed depends on the estate and the assets involved." },
      { question: "What if there is no will?", answer: "Letters of administration may be needed to appoint someone to administer the estate. Victorian intestacy rules determine distribution where they apply." },
    ],
  },
  "consumer-and-commercial-law": {
    title: "Consumer and commercial law | Purchases and business agreements",
    description: "Understand Australian consumer guarantees, disputes over faulty goods or services, and records that matter in a commercial contract dispute.",
    introduction: "A faulty purchase and a dispute over a business agreement can both involve a supplier, but different rules may apply. Start with what was bought, what was promised and how the transaction was documented.",
    situations: ["A retailer has refused a remedy after you reported a fault.", "The delivered goods or services differ from what was agreed.", "A supplier or customer disputes an invoice or a contract term."],
    questions: [
      { question: "Is a refund always available if something goes wrong?", answer: "The remedy depends on the circumstances, including whether a consumer guarantee applies and how serious the problem is. Possible remedies include a repair, replacement or refund." },
      { question: "Can a business purchase attract consumer guarantees?", answer: "Some business purchases can qualify under the Australian Consumer Law. The nature and value of the purchase and any exclusions matter." },
    ],
  },
  "company-law": {
    title: "Australian company law | Directors, shareholders and governance",
    description: "Explore company governance questions involving directors, shareholders, corporate records and changes in ownership or management.",
    introduction: "Company decisions can affect the company, its directors and its shareholders in different ways. When ownership, management or a proposed transaction changes, identify who has authority and how the decision should be recorded.",
    situations: ["A director is joining or leaving the company.", "Shareholders disagree about control or a proposed decision.", "You are considering a share transfer or reviewing company records."],
    questions: [
      { question: "Are directors and shareholders the same?", answer: "Directors manage the company and shareholders hold shares. The same person can have both roles, but the rights and responsibilities attached to each are different." },
      { question: "Which documents are useful in a governance dispute?", answer: "Gather the constitution if there is one, any shareholders' agreement, the share register, relevant minutes and correspondence about the decision." },
    ],
  },
  "taxation-law": {
    title: "Australian taxation law | ATO decisions and objections",
    description: "Understand what an ATO assessment or decision may mean, when an objection may be available and which records can help explain a tax dispute.",
    introduction: "A tax dispute often begins with a notice from the Australian Taxation Office or a difference between an assessment and the taxpayer's records. The specific decision and the tax period are central to working out the options.",
    situations: ["You have received an assessment you believe is incorrect.", "The ATO has asked for records or an explanation.", "You are reviewing an objection decision or a superannuation-related tax notice."],
    questions: [
      { question: "Can I object to every ATO decision?", answer: "There is a formal objection process for certain decisions. Check the type of decision and the relevant timeframe, which can vary." },
      { question: "What records should I keep together?", answer: "Keep the decision and its reasons, the relevant return or lodgement, and the records supporting the amount or treatment you dispute." },
    ],
  },
  "human-rights-law": {
    title: "Human rights and discrimination in Victoria",
    description: "Understand the distinction between Victorian discrimination complaints and the Charter of Human Rights, and identify useful records for an enquiry.",
    introduction: "Unfair treatment can raise different legal questions depending on who acted, where it happened and why. A discrimination issue in employment or services and a human rights issue involving a public authority may follow different routes.",
    situations: ["You believe a workplace or service provider treated you differently because of a protected attribute.", "You asked for a disability-related adjustment and want to understand the response.", "A public authority's decision has affected you and you want to understand what can be reviewed."],
    questions: [
      { question: "Do discrimination law and the Victorian Charter cover the same issues?", answer: "They operate differently. Equal opportunity law applies to discrimination in specified areas. The Charter deals with human rights in the Victorian public sector, including obligations of public authorities." },
      { question: "What helps explain a complaint?", answer: "Make a timeline of what happened, who was involved, what was said and any response you received. Keep relevant messages and policies." },
    ],
  },
  "employment-law": {
    title: "Australian employment law | Pay, conditions and dismissal",
    description: "Identify common workplace issues involving pay, awards, employment agreements and dismissal, and what records can help clarify your position.",
    introduction: "A workplace problem may involve the employment contract, an award or enterprise agreement, or statutory minimum standards. Which instruments apply can depend on the work performed and the employment arrangements.",
    situations: ["Your pay, hours or leave do not match your records or expectations.", "The terms or duties of your role have changed.", "You have received a dismissal letter or a proposed termination agreement."],
    questions: [
      { question: "Is my employment contract the only place to check?", answer: "An applicable award or enterprise agreement and statutory minimum standards can also matter. Start by identifying the role, classification and documents that apply." },
      { question: "What should I have ready for a pay or dismissal enquiry?", answer: "Keep the contract, rosters, payslips and relevant communications. If employment has ended, note the effective date and keep the termination notice because some application periods are short." },
    ],
  },
  "workcover-law": {
    title: "Victorian WorkCover | Workplace injury claims and disputes",
    description: "Learn how a workplace injury may lead to a Victorian WorkCover claim, which records matter and where claim disputes may be considered.",
    introduction: "A work-related injury or illness can involve medical treatment, time away from work and communications with an employer or WorkSafe agent. Keep the injury report, medical records and any claim decision together.",
    situations: ["You have reported an injury or illness connected with your work.", "Your capacity for work has changed during recovery.", "You have received a decision about a claim or payments that you wish to question."],
    questions: [
      { question: "Does reporting an injury automatically lodge a WorkCover claim?", answer: "Reporting an injury and making a claim are separate steps. WorkSafe Victoria provides information about the claim form and when a certificate of capacity is needed." },
      { question: "What if a claim decision is disputed?", answer: "Conciliation through the Workplace Injury Commission may be available. Identify the decision, its date and the reasons given before checking the applicable process." },
    ],
  },
  "transport-accident-law": {
    title: "Victorian transport accidents | TAC claims and decisions",
    description: "Understand the role of Victoria's Transport Accident Commission and what information may be useful after a transport accident.",
    introduction: "A transport accident in Victoria can involve treatment costs, time away from work and a possible TAC claim. The type of accident and the circumstances of the injury matter when assessing which scheme may apply.",
    situations: ["You were injured as a driver, passenger, rider or pedestrian.", "You want to identify information needed to make a TAC enquiry.", "You have received a TAC decision about treatment or payments."],
    questions: [
      { question: "Who assesses a TAC claim?", answer: "The Transport Accident Commission assesses claims under the Victorian scheme. The fact that an accident occurred does not by itself establish eligibility." },
      { question: "What if the accident happened while I was working?", answer: "Both the transport accident and workers compensation schemes may be relevant. Keep the incident and employment records and check which process applies to the circumstances." },
    ],
  },
  "personal-injury-law": {
    title: "Personal injury in Victoria | Negligence and evidence",
    description: "Understand why the cause of an injury, medical evidence and the applicable Victorian compensation scheme matter when considering your options.",
    introduction: "An injury may raise a question about compensation, but the circumstances determine which rules apply. An incident in a public place, at work or in traffic may involve different legal pathways.",
    situations: ["You were injured in a slip or fall in a public place.", "You believe unsafe premises contributed to an injury.", "You need to understand whether a statutory scheme or a negligence claim may be relevant."],
    questions: [
      { question: "Does an injury automatically establish negligence?", answer: "No. In a negligence claim, questions such as duty of care, breach and whether the breach caused the injury need to be assessed. Statutory schemes can have different requirements." },
      { question: "Which records may help explain the incident?", answer: "Keep incident reports, photographs, witness details, medical records and records of expenses or missed work. Note when and where the incident took place." },
    ],
  },
  "administrative-law": {
    title: "Administrative law | Government decisions and review in Victoria",
    description: "Understand the difference between complaints, merits review and judicial review after a decision by a government or public authority.",
    introduction: "A decision by a government body can affect a licence, an entitlement or another important interest. The decision-maker, the legal basis of the decision and the written reasons help determine what avenues are available.",
    situations: ["An authority has refused, suspended or cancelled a licence or approval.", "You want to understand the reasons for a decision affecting an entitlement.", "You are considering a complaint or a formal review following an agency decision."],
    questions: [
      { question: "How is merits review different from judicial review?", answer: "Where available, merits review reconsiders the substance of a decision. Judicial review generally examines whether the decision was made lawfully, including whether the correct process was followed." },
      { question: "Is an Ombudsman complaint the same as seeking formal review?", answer: "They are separate routes. An Ombudsman may consider certain complaints about public bodies. Check any review route and timeframe separately, especially if a decision letter identifies a deadline." },
    ],
  },
};
