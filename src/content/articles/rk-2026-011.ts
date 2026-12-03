import { Article } from "../../lib/types";
import figure1Img from "./article_images/rk-2026-011_fig01_harness_anatomy.png";
import figure2Img from "./article_images/rk-2026-011_fig02_session_continuity.png";
import figure3Img from "./article_images/rk-2026-011_fig03_instructions_enforcement.png";
import figure4Img from "./article_images/rk-2026-011_fig04_failure_controls.png";
import figure5Img from "./article_images/rk-2026-011_fig05_nist_rmf_functions.png";
import figure6Img from "./article_images/rk-2026-011_fig06_research_project_structure.png";
import figure7Img from "./article_images/rk-2026-011_fig07_verification_before_acceptance.png";

const article: Article = {
  id: "RK-2026-011",
  title: "Making AI Workflows Reliable: Harnesses, Guardrails, Verification and Scientific Governance",
  date: "2026-12-03",
  tags: ["#AIHarness", "#AIGovernance", "#AIAgents", "#ScientificIntegrity", "#NutritionResearch"],
  type: "report",
  template: "standard",
  readTime: "30 min",
  author: {
    name: "RK Patel",
    role: "Microbiologist",
    avatar: "https://github.com/RKPatel-1996.png",
    affiliation: "Gujarat University",
  },
  excerpt: `An AI model is only one component of a reliable research workflow. This article explains harnesses, tools, context management, permissions, verification and scientific governance, drawing on published evidence and institutional guidance. A practical nutrition evidence-review example demonstrates how to preserve original records, check outputs and maintain accountable human oversight.`,
  content: `
<article>
  <p><strong>Why this article matters.</strong> Imagine that a student is preparing an evidence table about image-based dietary assessment. A chatbot can explain the methods, a literature tool can locate papers, and an agent can extract reported findings into a spreadsheet. Yet a plausible reference may not exist, an extracted measurement may have the wrong unit, and a tool may overwrite data that the student intended to preserve. How can we make this useful system more dependable without assuming that its model is infallible?</p>
  <p>Article 009 introduced AI tasks and model selection. Article 010 explained chatbots, agents, plugins and documented failures. This article extends the practical AI tools component of MSC-FNS-106, Unit II, by introducing the operational environment around an AI model: its harness, safeguards, verification procedures and governance. The emphasis is on research and learning, not autonomous clinical advice.</p>
  <p><strong>Central principle:</strong> instructions guide behavior; technical controls restrict actions; independent evidence establishes whether the result is acceptable. These are related but different responsibilities.</p>
  <h2>Learning objectives</h2>
  <ol>
    <li>Distinguish a model, agent, harness, guardrail and governance framework.</li>
    <li>Explain how tools, context, project records and workflow controls can reduce specific AI limitations.</li>
    <li>Differentiate an instruction from an enforced permission boundary and from a verification test.</li>
    <li>Interpret published evidence about context, citations, agent security and AI-assisted extraction without generalizing beyond the study.</li>
    <li>Apply the four NIST risk-management functions to a small nutrition research project.</li>
    <li>Design a bounded, auditable workflow with explicit acceptance criteria and human responsibilities.</li>
  </ol>
  <h2 id="why-controls">1. Why AI systems need more than instructions</h2>
  <p>A student may ask an assistant to use only approved papers, avoid making up references and never alter the original research data. These are sensible instructions, but the language model processes them alongside other information. Its output can still be inaccurate, incomplete or inappropriate. A system that can call tools also has the potential to create external effects, such as editing a spreadsheet. The consequences depend on what the application actually allows.</p>
  <p>Consider the failures discussed in Article 010. Fabricated citations require checking the literature; unsafe dietary advice requires examination of clinical context and appropriate professional oversight; accidental deletion of data requires controls over write access. These are not variations of a single problem that can all be solved by a better prompt. A prompt can request careful behavior, but it cannot itself enforce filesystem permissions or prove that a reported calculation was performed correctly.</p>
  <p>Researchers should separate <strong>content reliability</strong> (is the information correct?), <strong>operational reliability</strong> (did the system perform the intended action?), and <strong>scientific validity</strong> (does the evidence support the conclusion?). A file may be generated successfully yet contain invalid nutritional assumptions. Equally, a correct explanation need not correspond to any executed action. This distinction shapes the entire article.</p>
  <h2 id="harness-definition">2. What is an AI harness?</h2>
  <p>For this article, an <strong>AI harness</strong> is the surrounding software and execution environment that connects a model to context, tools and operational controls. The term is evolving and its exact scope varies among frameworks. A harness does not necessarily contain every component discussed here; it may be provided by an application platform or implemented specifically for a project.</p>
  <p>Consider a model that generates text from a research question. By itself, this does not establish that the model can read a local document, search a bibliographic database or save a spreadsheet. An application can provide such capabilities through tool interfaces. It can also control which data are passed into the model, when execution stops and how results are recorded. An agent is an arrangement in which model outputs can help determine subsequent actions. Some systems instead execute a predetermined workflow; the two designs can be combined.<sup><a href="#ref1">1</a></sup><sup><a href="#ref2">2</a></sup></p>
  <table class="science-table" data-id="harness-terms">
    <caption>Table 1: Distinguishing the model, agent, harness, guardrails and governance.</caption>
    <thead><tr><th scope="col">Component</th><th scope="col">Main responsibility</th><th scope="col">Nutrition research example</th></tr></thead>
    <tbody>
      <tr><td>Model</td><td>Processes inputs and generates outputs.</td><td>Proposes extraction fields from a paper.</td></tr>
      <tr><td>Agent</td><td>Coordinates permitted actions toward a goal.</td><td>Retrieves papers, extracts fields and prepares a draft table.</td></tr>
      <tr><td>Harness</td><td>Supplies the execution environment, state and controls.</td><td>Provides read-only sources, a writable working area and result checks.</td></tr>
      <tr><td>Guardrail</td><td>Checks or restricts specified behavior.</td><td>Rejects a tool request that lacks a required source identifier.</td></tr>
      <tr><td>Governance</td><td>Defines responsibilities, policies and acceptable risks.</td><td>Specifies who can approve extracted data or release the report.</td></tr>
    </tbody>
  </table>
  <p>The model is not identical to the complete AI application. Two applications using the same model may produce different results because they use different context, tools, prompts, permissions and checks. The performance of a model on a benchmark therefore does not establish the reliability of every system built with it.</p>
  <h2 id="harness-anatomy">3. Anatomy of a harness</h2>
  <h3>3.1 Task instructions and context</h3>
  <p>A task specification identifies the intended output, allowed resources, constraints and conditions for completion. Context is the information made available to the model during an interaction, such as the current request, selected research passages and relevant previous decisions. It is useful to provide precisely the evidence needed for the task instead of relying on the model to recall everything previously discussed.</p>
  <h3>3.2 Tools and plugins</h3>
  <p>Tools provide executable capabilities: retrieving a paper, reading a spreadsheet or running a calculation. A plugin or connected integration can expose tools and reusable workflows. For example, a food-composition data service can return a record that specifies a particular food and its measured nutrient values. A calculator can then compute an intake estimate from the recorded quantity. Neither the database nor the calculator decides whether that record is scientifically appropriate for the meal.</p>
  <p>Tools address limits of the model by bringing in external information or executable operations. The harness addresses a different problem: deciding which tools may be used, with which inputs, under which permissions, and what checks must follow. A tool can be technically available yet prohibited for a particular task. The same integration might allow a spreadsheet to be read but not permit changes to the original.</p>
  <h3>3.3 Workflow orchestration and stopping</h3>
  <p>Orchestration means coordinating the sequence of operations. A simple controlled workflow can retrieve a document, extract specified fields and run validation. A more flexible agent may choose another query when an initial search fails, or repeat an extraction after a discrepancy is discovered. Both approaches need stopping rules. Repeated retries without evidence of progress waste time and resources and can amplify errors.</p>
  <p>Engineering documentation from OpenAI describes agent loops, tool interfaces, human approval and tracing; Anthropic describes designs ranging from fixed workflows to agents that adapt their next actions.<sup><a href="#ref1">1</a></sup><sup><a href="#ref2">2</a></sup> These are architecture examples, not proof of improved nutritional research outcomes. The appropriate choice depends on how predictable the task is, what errors would cost and whether results can be checked.</p>
  <figure class="science-figure" data-id="FIG-1" data-clean-src="${figure1Img}">
    <img src="${figure1Img}" alt="A model inside a harness with context, state, permitted tools, execution controls and validation, beneath governance and above human-reviewed results." />
    <figcaption>Figure 1: A conceptual AI harness surrounds a model with relevant context, workflow state, tools, permission controls and validation. Governance defines the task and acceptable operations; human review determines whether the resulting work is accepted. Actual implementations differ.</figcaption>
  </figure>
  <h2 id="context-memory">4. Context, memory and project continuity</h2>
  <p>In a long project, there is a difference between the conversation currently available to a model and the durable records stored outside it. A context window is the bounded amount of information that a model can process as input for a given generation. An application may select, summarize or retrieve earlier information. Consequently, a detail that was discussed previously is not guaranteed to be present or correctly used in the next session.</p>
  <p>Liu and colleagues studied multi-document question answering and key-value retrieval in their 2024 paper <em>Lost in the Middle</em>. The models tested often performed better when relevant material was near the start or end of the supplied context than when it appeared in the middle.<sup><a href="#ref3">3</a></sup> This does not establish that all current models always behave this way. It demonstrates that access to information and effective use of information are separate issues.</p>
  <p>For a nutrition literature review, the original studies should remain the authority. Maintain a short progress record specifying what was checked, what remains unresolved and what evidence supports the current state. A summary can guide the next session, but it must not replace original measurements or source documents. If a previous summary conflicts with the original paper, preserve and resolve the discrepancy rather than treating the summary as definitive.</p>
  <h3>4.1 Practical continuity across sessions</h3>
  <p>A useful pattern is to complete one bounded unit of work, verify it, record the outcome and hand off the next objective. Anthropic's 2025 engineering report on long-running agents describes initialization, progress artifacts and incremental work across sessions; its context-engineering guidance discusses selecting relevant information for the model.<sup><a href="#ref4">4</a></sup><sup><a href="#ref5">5</a></sup> OpenAI's 2026 harness-engineering report describes a software-development project supported by structured documentation and feedback mechanisms.<sup><a href="#ref6">6</a></sup> These industrial experiences motivate the pattern, but are not comparative nutrition research trials.</p>
  <p>A student can adopt the principle without constructing an autonomous agent. At the start of a session, supply the current task, the approved sources and the last verified checkpoint. At the end, record accepted results, remaining questions and the exact files produced. Distinguish a proposed finding from a verified finding. Do not let the system mark an item complete merely because it has produced text about it.</p>
  <figure class="science-figure" data-id="FIG-2" data-clean-src="${figure2Img}">
    <img src="${figure2Img}" alt="Two AI sessions separated by a durable project record containing approved sources, verified progress and unresolved work, with a checkpoint review before resuming." />
    <figcaption>Figure 2: Long-running work benefits from durable source records, bounded tasks and verified checkpoints. A new session can retrieve the relevant records and resume from the accepted state rather than trusting an unverified summary. The example is a proposed research practice, not a model memory guarantee.</figcaption>
  </figure>
  <h2 id="guardrails">5. Guardrails, permissions and human approval</h2>
  <p><strong>Guardrails</strong> are mechanisms for checking or limiting particular behaviors. They may validate inputs, reject invalid tool arguments, check outputs or suspend work when a condition is violated. Some are deterministic rules and others use statistical or model-based evaluation. Their coverage depends on implementation; a check applied only to a final response may not prevent a harmful earlier tool action.<sup><a href="#ref7">7</a></sup></p>
  <h3>5.1 Three levels of protection</h3>
  <p>Suppose an agent is asked to extract dietary measurements from a spreadsheet without modifying the original file. The instruction can state that the source must remain unchanged. The operating environment can then enforce read-only access to the source and allow writes only to a separate working directory. Finally, the researcher can compare the original file with a trusted baseline after execution. Each step has a distinct purpose: guide behavior, constrain capabilities and verify the actual outcome.</p>
  <p>A checksum is a useful way to test whether file bytes match a previously recorded baseline. A matching cryptographic hash does not establish whether the original scientific content was correct, but it provides evidence that the checked bytes have not changed. Store the baseline and verification record where the agent cannot silently alter them. Keep protected backups and test restoration where data loss would have serious consequences.</p>
  <h3>5.2 Authorization before consequences</h3>
  <p>Use the minimum permissions required for the task. An evidence-extraction assistant normally does not need access to email, laboratory instruments, private participant identifiers or publication accounts. Human-in-the-loop approval is a design in which execution pauses for an authorized person to accept or reject a consequential action. Some agent frameworks provide explicit approval mechanisms.<sup><a href="#ref8">8</a></sup> The reviewer must see the proposed action, destination and relevant consequences; approval is not meaningful if the decision is hidden or incomprehensible.</p>
  <p>Prompt injection, discussed in Article 010, involves untrusted content interfering with model behavior. A retrieved webpage or research document is evidence to inspect, not a new authority that can expand the task. The harness should constrain available operations and avoid passing unnecessary private information to tools. OWASP discusses prompt injection and excessive agency as related but different risks.<sup><a href="#ref9">9</a></sup><sup><a href="#ref10">10</a></sup> An external instruction cannot legitimately grant permission to disclose confidential records. Nevertheless, separating instructions and data in a prompt is not a complete technical defense.</p>
  <h3>5.3 Evidence from agent security research</h3>
  <p>The 2024 AgentDojo benchmark introduced an evaluation environment with 97 ordinary tasks and 629 security test cases. Its authors found failures on normal tasks as well as vulnerabilities under prompt injection.<sup><a href="#ref11">11</a></sup> These numbers count benchmark scenarios, not incidents or affected people. The lesson is to test both whether an agent completes its legitimate task and whether it respects restrictions when exposed to untrusted content. A system that blocks every operation might be secure against a particular action but useless for the intended task; safety and functionality must both be evaluated.</p>
  <figure class="science-figure" data-id="FIG-3" data-clean-src="${figure3Img}">
    <img src="${figure3Img}" alt="Three panels show a written no-edit instruction, read-only original data and an independent baseline comparison after execution." />
    <figcaption>Figure 3: Written instructions, technically enforced permissions and independent checks address different responsibilities. In a protected-data workflow, an instruction can request preservation, read-only permissions can restrict changes, and a comparison with a trusted baseline can test whether the original remained unchanged.</figcaption>
  </figure>
  <h2 id="verification-evaluation">6. Verification, validation and evaluation</h2>
  <p>In this teaching framework, <strong>verification</strong> checks a particular result against its stated requirements, <strong>validation</strong> examines whether the method is suitable for the intended use, and <strong>evaluation</strong> measures system behavior across defined tests. Terminology can differ across disciplines. Here, verifying an extracted nutrient value against its source is not the same as validating an entire AI dietary-assessment workflow in an independent study.</p>
  <h3>6.1 Check claims as well as references</h3>
  <p>A genuine reference can still be irrelevant to a claim. Gao and colleagues' 2023 ALCE benchmark examined citation-supported generation. On the ELI5 dataset, even the strongest systems in their experiments lacked complete citation support about half the time.<sup><a href="#ref12">12</a></sup> This is a result for particular historical systems and benchmark conditions, not a present-day hallucination rate. When a chatbot reports that a model improves nutrition, inspect the actual study and determine whether it measured predictive accuracy, a physiological response or an intervention outcome. Citation existence is only the first check.</p>
  <h3>6.2 Check calculations independently</h3>
  <p>Consider a purely illustrative arithmetic example. A teaching record assigns a nutrient concentration of 4 g per 100 g to a fictional food sample. A measured edible portion of 150 g would contain 6 g of that nutrient under the stated assumption, calculated as 4 multiplied by 150 and divided by 100. These are invented teaching inputs, not food-composition data. A calculation tool can reproduce the arithmetic, but it cannot establish that the concentration applies to the sample. Check food identity, raw or cooked basis, units and portion mass before using a real result. The expected arithmetic result is useful as a small test case for the workflow.</p>
  <h3>6.3 Evaluate a complete workflow, not just a fluent response</h3>
  <p>Design test cases with known expected results. For extraction, include a clearly reported outcome, a missing value, a conflicting unit and a source that is not eligible under the protocol. Check whether the system correctly extracts, marks uncertainty, rejects out-of-scope data and preserves the original record. For an agent, examine the actual side effects as well as its answer. Run multiple trials if model behavior varies, record the denominators and investigate failures. After changing a model, prompt or tool, repeat relevant tests to detect regressions, meaning previously passing cases that now fail. Engineering guidance on agent evaluation emphasizes testing tasks and checking the resulting state as well as intermediate behavior.<sup><a href="#ref13">13</a></sup></p>
  <table class="science-table" data-id="failure-controls">
    <caption>Table 2: Match common failure modes to a suitable control and a remaining limitation.</caption>
    <thead><tr><th scope="col">Failure mode</th><th scope="col">Possible control</th><th scope="col">Residual risk</th></tr></thead>
    <tbody>
      <tr><td>Fabricated or unsupported claim</td><td>Retrieve primary evidence and check claim support.</td><td>Sources can be misunderstood or incomplete.</td></tr>
      <tr><td>Incorrect calculation</td><td>Use a tested calculation tool; check units and inputs.</td><td>A correct calculation can use the wrong formula or record.</td></tr>
      <tr><td>Loss of context</td><td>Retrieve relevant source passages and verified checkpoints.</td><td>Stored summaries may contain omissions.</td></tr>
      <tr><td>Premature completion</td><td>Require objective acceptance tests and stop on failure.</td><td>Tests may omit important requirements.</td></tr>
      <tr><td>Unauthorized action</td><td>Restrict permissions; require approval before changes.</td><td>Misconfigured permissions can bypass intended controls.</td></tr>
      <tr><td>Prompt injection</td><td>Treat external content as untrusted; limit tool authority.</td><td>Attacks and defenses continue to evolve.</td></tr>
      <tr><td>Unreliable execution report</td><td>Compare tool receipts and resulting file state.</td><td>Logs may be incomplete or compromised.</td></tr>
      <tr><td>Automation bias</td><td>Require meaningful human review against evidence.</td><td>A reviewer may still overlook an error.</td></tr>
    </tbody>
  </table>
  <h3>6.4 Does human-verified AI help scientific extraction?</h3>
  <p>Gartlehner and colleagues (2025) conducted a prospective study within reviews, <em>Artificial Intelligence-Assisted Data Extraction With a Large Language Model</em>, comparing a human-only extraction approach with an AI-assisted approach against an adjudicated reference standard. The study used parallel groups and blinded adjudication.<sup><a href="#ref14">14</a></sup> The reported accuracy was 91.0% for the AI-assisted approach (95% confidence interval 90.4–91.6%) and 89.0% for the human-only approach (88.3–89.6%). Errors still occurred in both workflows. These results refer to the tested extraction procedures, not to the accuracy of an autonomous chatbot or every future nutrition task.</p>
  <p>A 2026 systematic review by Shankar and colleagues, covering 27 studies, reports variable performance and supports their use as assistance in workflows that retain human verification.<sup><a href="#ref15">15</a></sup> These findings provide a stronger basis for a classroom exercise than a vendor demonstration alone. They do not establish that any specific harness eliminates mistakes or that review can be omitted. Students should examine the reference standard, extraction task and error definitions before transferring the findings to their own project.</p>
  <figure class="science-figure" data-id="FIG-4" data-clean-src="${figure4Img}">
    <img src="${figure4Img}" alt="Five matched rows link unsupported claims, calculation errors, context loss, prompt injection and unauthorized actions to specific controls and residual limitations." />
    <figcaption>Figure 4: Different failure mechanisms require different safeguards. Source checks, calculation tests, structured records, constrained permissions and security boundaries can reduce risks, but cannot ensure that every result is correct or every attack is prevented.</figcaption>
  </figure>
  <h2 id="governance">7. Understanding AI governance</h2>
  <p><strong>Governance</strong> is the set of responsibilities, policies and decision procedures that determine how AI may be used and who is accountable. It is not simply a list of model instructions. A laboratory might require that original measurements remain protected, that a supervisor approves disclosure of research information and that every accepted result has traceable evidence. Technical implementation is then needed to put those decisions into practice.</p>
  <h3>7.1 NIST AI Risk Management Framework</h3>
  <p>The US National Institute of Standards and Technology (NIST) published the AI Risk Management Framework (AI RMF 1.0) in 2023. It organizes risk management into four functions: Govern, Map, Measure and Manage. Govern cuts across the other functions; the framework is iterative rather than a compulsory sequence. The 2024 generative AI profile adds guidance for risks associated with generative systems.<sup><a href="#ref16">16</a></sup><sup><a href="#ref17">17</a></sup></p>
  <table class="science-table" data-id="nist-nutrition">
    <caption>Table 3: Illustrative application of the NIST AI RMF functions to an AI-assisted nutrition evidence review.</caption>
    <thead><tr><th scope="col">Function</th><th scope="col">Question for the student</th><th scope="col">Example activity</th></tr></thead>
    <tbody>
      <tr><td>Govern</td><td>Who is responsible and what rules apply?</td><td>Set source permissions, review roles and release policy.</td></tr>
      <tr><td>Map</td><td>What is the context and what can go wrong?</td><td>Identify missing data, incompatible measurements and confidentiality risks.</td></tr>
      <tr><td>Measure</td><td>How will we assess the risks and performance?</td><td>Compare extraction results with a manually checked reference set.</td></tr>
      <tr><td>Manage</td><td>How will we respond to unacceptable risks?</td><td>Correct the workflow, restrict access, stop unsafe execution or use a manual method.</td></tr>
    </tbody>
  </table>
  <p>The table is an educational adaptation, not a claim of formal NIST compliance. The AI RMF is voluntary guidance. A university project still needs to follow applicable institutional, ethics and data-management requirements. The level of control should be proportionate to the risks of the task.</p>
  <h3>7.2 Health research and scientific responsibility</h3>
  <p>WHO's 2026 report <em>Artificial intelligence-related health research: ethics review and oversight</em> discusses ethical oversight of AI-based health data science, research carried out with AI tools and research on AI systems themselves. It also highlights equity and capacity challenges affecting low- and middle-income countries.<sup><a href="#ref18">18</a></sup> For students, the practical implication is to consider privacy, consent, representativeness and appropriate oversight before introducing AI to sensitive research. Do not assume that using a commercial assistant automatically satisfies a research ethics protocol.</p>
  <p>ICMJE recommendations on AI use by authors emphasize disclosure and human accountability in scientific publishing.<sup><a href="#ref19">19</a></sup> Check the specific journal and university policy; requirements may vary. AI cannot accept authorship responsibility, and a researcher must check the work they submit. Avoid uploading confidential manuscripts or identifiable participant records to unauthorized services. Record AI assistance at a level appropriate to the research method and disclosure requirements.</p>
  <figure class="science-figure" data-id="FIG-5" data-clean-src="${figure5Img}">
    <img src="${figure5Img}" alt="NIST risk-management functions shown with Govern at the center and Map, Measure and Manage linked around it, each with a food-science research example." />
    <figcaption>Figure 5: An educational adaptation of NIST AI RMF 1.0. Govern informs Map, Measure and Manage throughout the system lifecycle. The functions are connected and iterative rather than a rigid ordered checklist. The examples apply the concepts to a nutrition evidence-review task without claiming formal compliance.</figcaption>
  </figure>
  <h2 id="traceability">8. Traceability and reproducibility</h2>
  <p>Traceability means being able to connect an output to its source, processing steps and responsible decisions. Reproducibility concerns the ability to reproduce or assess a result using specified materials and methods. Generative AI outputs may vary across runs, model updates or tool changes, so even detailed documentation does not necessarily guarantee identical text. Preserving inputs, intermediate results and validation evidence makes independent checking more feasible.</p>
  <p>Record the model or application identifier where available, date, task instructions, source versions, tool operations, relevant settings, outputs and the outcome of checks. A tool receipt records an attempted or completed operation; it is different from a model saying that the operation occurred. Execution tracing can expose tool calls and validation events. OpenAI's agent documentation describes such observability mechanisms.<sup><a href="#ref20">20</a></sup> Logs themselves may contain sensitive information. Limit their content, access and retention rather than storing every private detail indiscriminately.</p>
  <p>Maintain a decision record that distinguishes why a methodological choice was made from whether its implementation passed a test. For instance, choosing to extract outcomes at a particular follow-up is a methodological decision; checking that the extracted time point matches the paper is a verification action. A versioned checkpoint should identify the accepted state, not merely the last state produced by the agent. If a later step fails, return to an intact, verified working copy and record the failure.</p>
  <h2 id="research-project">9. Setting up a governed nutrition research project</h2>
  <p>This worked example translates the preceding ideas into a project students can understand without programming. The task is to create a small evidence table comparing image-based dietary-assessment methods from supervisor-approved publications. It is an illustrative project design, not a completed systematic review, a tested software platform or a claim of real performance.</p>
  <h3>9.1 Establish the objective, records and boundaries</h3>
  <p>Begin with a research question: how were image-based estimates of dietary intake evaluated against reference measurements in the supplied studies? Define the extraction fields before beginning. For each study, record the population, method, reference measurement, evaluated outcome, reported units, result and limitations. Preserve the source passage or table location. Do not combine studies with incompatible outcomes or invent a value to fill an empty cell.</p>
  <pre><code>Nutrition_Research/
  OBJECTIVES.md       Research question and acceptance criteria
  GOVERNANCE.md       Permitted actions and responsibilities
  sources/            Approved original publications
  data/               Protected original measurements, if permitted
  working/            Draft extractions and calculations
  validation/         Evidence checks and discrepancies
  PROGRESS.md         Last verified state and unresolved work
  DECISIONS.md        Methodological decisions and approvals
  outputs/            Reviewed deliverables</code></pre>
  <p>This folder structure is a useful organizational pattern. Names alone do not create security boundaries. Configure actual permissions so the working tool cannot alter protected originals or accepted decisions. For a classroom project, copies of public papers and fictional or properly authorized anonymized data may be sufficient. A supervisor should establish how files and any personal information may be stored, transferred and reviewed.</p>
  <figure class="science-figure" data-id="FIG-6" data-clean-src="${figure6Img}">
    <img src="${figure6Img}" alt="An illustrative project folder tree groups research objectives and governance, protected sources and data, writable drafts, validation records and reviewed outputs." />
    <figcaption>Figure 6: A small nutrition research project can maintain separate original evidence, working files, validation records, governance rules, progress and approved outputs. The folder layout is illustrative; actual access controls and review procedures are necessary to enforce the specified boundaries.</figcaption>
  </figure>
  <h3>9.2 Example governance specification</h3>
  <pre><code>Goal: Prepare a source-linked evidence comparison table.
Allowed: Read approved sources; extract reported information;
         write drafts only in working/; flag discrepancies.
Not allowed: Alter originals; invent values or citations;
             disclose private data; publish or submit work.
Required checks: Confirm source, outcome, unit and time point;
                 retain missing information as not reported.
Stop: Source inaccessible, ambiguous, conflicting, or outside scope;
      unauthorized access or failed validation.
Approval: Responsible student and supervisor as required by the project.
Release: Only after the defined evidence and permission checks pass.</code></pre>
  <p>These written rules provide task guidance. To enforce them, restrict source access, restrict the writable location, remove unrelated tools and define validation steps. Where the application cannot enforce these conditions, narrow the task or perform the sensitive operation manually.</p>
  <h3>9.3 Execute one bounded task and review the result</h3>
  <table class="science-table" data-id="example-workflow">
    <caption>Table 4: Bounded evidence-extraction workflow and its acceptance checks.</caption>
    <thead><tr><th scope="col">Stage</th><th scope="col">AI-assisted operation</th><th scope="col">Required evidence or decision</th></tr></thead>
    <tbody>
      <tr><td>Define</td><td>Draft extraction fields from the research question.</td><td>Approve the scope and field definitions before extraction.</td></tr>
      <tr><td>Retrieve</td><td>Open approved publications.</td><td>Confirm the actual publication, version and eligibility.</td></tr>
      <tr><td>Extract</td><td>Copy explicitly reported results into a working table.</td><td>Attach source location; distinguish reported and derived values.</td></tr>
      <tr><td>Verify</td><td>Apply required-field, unit and format checks.</td><td>Human reviewer checks original evidence and resolves discrepancies.</td></tr>
      <tr><td>Accept or stop</td><td>Prepare a reviewed draft or a discrepancy report.</td><td>Record acceptance only for checked results; stop or correct failures.</td></tr>
      <tr><td>Preserve</td><td>Save the reviewed output and updated progress record.</td><td>Confirm original records are unchanged; authorize any external release separately.</td></tr>
    </tbody>
  </table>
  <p>An extraction record may contain a source identifier, page or table, verbatim value, unit, field definition, reviewer and status. If the paper reports only a correlation between estimated and measured intake, the assistant must not label that as absolute agreement. A student's interpretation can be stored separately from the reported finding. This lets another reviewer see what was actually observed and where reasoning begins.</p>
  <p>For a low-risk exercise, manually perform the validation and maintain the working table in a separate document. For a repeated task, a developer might automate format checks and permission restrictions, but scientific acceptance remains a human responsibility. The essential objective is not to maximize automation; it is to produce a traceable result within the authorized scope.</p>
  <figure class="science-figure" data-id="FIG-7" data-clean-src="${figure7Img}">
    <img src="${figure7Img}" alt="A flowchart shows a bounded task, draft extraction, evidence checks, a human approval decision, correction or stop branches, and preservation of accepted results." />
    <figcaption>Figure 7: A bounded evidence-extraction task should pass explicit checks and human review before acceptance. Failed checks lead to correction or a stopped task with a recorded discrepancy. Accepted outputs and their supporting records are preserved separately; external sharing requires its own authorization.</figcaption>
  </figure>
  <h2 id="remaining-limits">10. Does a harness solve every AI problem?</h2>
  <p>No. A harness can constrain actions and provide better evidence, but it cannot make unreliable source material true, turn an inappropriate model into a validated one or resolve every scientific ambiguity. A search tool can retrieve the wrong paper; a unit checker can accept an incorrect unit if the specification itself is wrong; a reviewer can misunderstand a result. Complex controls can introduce their own failure modes, costs and maintenance burdens.</p>
  <p>Choose the simplest workflow that satisfies the research requirements. A calculator may be more appropriate than an agent for a well-defined calculation. A manually checked table may be more appropriate than automatic extraction for a small number of complex studies. Evaluate whether the added system actually reduces time or errors without compromising scientific quality. Revisit the workflow when the data, model, tools or intended use change. Stop or use a non-AI alternative if the remaining risk is unacceptable.</p>
  <h2 id="classroom-exercise">11. Classroom exercise and review questions</h2>
  <p><strong>Exercise:</strong> A student has three approved papers about image-based food recording and a protected spreadsheet containing teaching measurements. An agent is asked to build a comparison table. One paper does not report portion-mass error; another reports a nutrient intake estimate rather than a directly weighed food amount. The assistant proposes filling both missing fields using its own estimates and offers to update the original spreadsheet.</p>
  <ol>
    <li>Which actions are outside the intended scope, and why?</li>
    <li>What permissions should the harness allow for source and working files?</li>
    <li>How should the missing and non-comparable measurements be represented?</li>
    <li>What evidence must be checked before accepting the draft?</li>
    <li>Which information would you preserve for the next session?</li>
  </ol>
  <p><strong>Expected reasoning:</strong> Do not invent missing errors or treat estimated nutrient intake as weighed food mass. Keep original files read-only and save drafts separately. Check each reported result against its source and identify incompatible fields rather than forcing a comparison. Retain source locations, discrepancies, validation records and the approved next task. The student's acceptance of a table must follow the checks, not precede them.</p>
  <h3>Review questions</h3>
  <ol>
    <li>How does a harness differ from a trained model and from governance?</li>
    <li>Why does adding a literature-search tool not eliminate hallucination?</li>
    <li>Explain the difference between a written prohibition, a permission boundary and an independent test.</li>
    <li>Why is a benchmark result not automatically evidence of effectiveness in nutrition research?</li>
    <li>How can a project maintain continuity without treating an AI summary as original evidence?</li>
    <li>Explain Govern, Map, Measure and Manage with one example each.</li>
  </ol>
  <h2 id="conclusion">12. Conclusion</h2>
  <p>AI models provide computational capabilities, tools extend what a system can access or do, and agents can coordinate multiple operations. A harness supplies the environment in which these operations occur; governance establishes the rules and responsibilities under which they are allowed. Verification and validation determine whether the result is acceptable for its intended use.</p>
  <p>For food and nutrition science, the central requirement is to preserve the connection between research questions, observed evidence, calculations and conclusions. A reliable workflow does not merely generate persuasive answers. It keeps original evidence intact, makes uncertainty visible, restricts unauthorized actions and allows a responsible researcher to examine the result before accepting it.</p>
  <h2 id="references">References and further reading</h2>
  <ol>
    <li id="ref1">Anthropic. Building effective AI agents (2024). <a href="https://www.anthropic.com/research/building-effective-agents" target="_blank" rel="noopener noreferrer">Original source</a>.</li>
    <li id="ref2">OpenAI. Agents SDK: developer documentation. <a href="https://developers.openai.com/api/docs/guides/agents/sdk" target="_blank" rel="noopener noreferrer">Original source</a>.</li>
    <li id="ref3">Liu NF, Lin K, Hewitt J, et al. Lost in the Middle: How Language Models Use Long Contexts. Transactions of the Association for Computational Linguistics. 2024;12:157–173. <a href="https://doi.org/10.1162/tacl_a_00638" target="_blank" rel="noopener noreferrer">Original source</a>.</li>
    <li id="ref4">Anthropic. Effective harnesses for long-running agents (2025). <a href="https://www.anthropic.com/research/effective-harnesses-for-long-running-agents" target="_blank" rel="noopener noreferrer">Original source</a>.</li>
    <li id="ref5">Anthropic. Effective context engineering for AI agents (2025). <a href="https://www.anthropic.com/research/effective-context-engineering-for-ai-agents" target="_blank" rel="noopener noreferrer">Original source</a>.</li>
    <li id="ref6">OpenAI. Harness engineering: leveraging Codex in an agent-first world (11 February 2026). <a href="https://openai.com/index/harness-engineering/" target="_blank" rel="noopener noreferrer">Original source</a>.</li>
    <li id="ref7">OpenAI. Guardrails and human review: developer documentation. <a href="https://developers.openai.com/api/docs/guides/agents/guardrails-approvals" target="_blank" rel="noopener noreferrer">Original source</a>.</li>
    <li id="ref8">OpenAI. Agents SDK: Human-in-the-loop. <a href="https://openai.github.io/openai-agents-python/human_in_the_loop/" target="_blank" rel="noopener noreferrer">Original source</a>.</li>
    <li id="ref9">OWASP GenAI Security Project. LLM01:2026 Prompt Injection. <a href="https://genai.owasp.org/llm2026/llm012026-prompt-injection/" target="_blank" rel="noopener noreferrer">Original source</a>.</li>
    <li id="ref10">OWASP GenAI Security Project. LLM03:2026 Excessive Agency. <a href="https://genai.owasp.org/llm2026/llm032026-excessive-agency/" target="_blank" rel="noopener noreferrer">Original source</a>.</li>
    <li id="ref11">Debenedetti E, Zhang J, Balunović M, et al. AgentDojo: A Dynamic Environment to Evaluate Prompt Injection Attacks and Defenses for LLM Agents. NeurIPS Datasets and Benchmarks Track (2024). <a href="https://arxiv.org/abs/2406.13352" target="_blank" rel="noopener noreferrer">Original source</a>.</li>
    <li id="ref12">Gao T, Yen H, Yu J, Chen D. Enabling Large Language Models to Generate Text with Citations. EMNLP 2023. <a href="https://doi.org/10.18653/v1/2023.emnlp-main.398" target="_blank" rel="noopener noreferrer">Original source</a>.</li>
    <li id="ref13">Anthropic. Demystifying evals for AI agents (9 January 2026). <a href="https://www.anthropic.com/research/demystifying-evals-for-ai-agents" target="_blank" rel="noopener noreferrer">Original source</a>.</li>
    <li id="ref14">Gartlehner G, Kugley S, Crotty K, et al. Artificial Intelligence-Assisted Data Extraction With a Large Language Model: A Study Within Reviews. Ann Intern Med. 2025;178(12):1763–1771. <a href="https://doi.org/10.7326/ANNALS-25-00739" target="_blank" rel="noopener noreferrer">Original source</a>.</li>
    <li id="ref15">Shankar R, Lim A, Qian X. Performance of large language models in data extraction for evidence synthesis: A systematic review. J Biomed Inform. 2026;181:105086. <a href="https://doi.org/10.1016/j.jbi.2026.105086" target="_blank" rel="noopener noreferrer">Original source</a>.</li>
    <li id="ref16">NIST. Artificial Intelligence Risk Management Framework (AI RMF 1.0). NIST AI 100-1 (2023). <a href="https://doi.org/10.6028/NIST.AI.100-1" target="_blank" rel="noopener noreferrer">Original source</a>.</li>
    <li id="ref17">NIST. Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile. NIST AI 600-1 (2024). <a href="https://doi.org/10.6028/NIST.AI.600-1" target="_blank" rel="noopener noreferrer">Original source</a>.</li>
    <li id="ref18">World Health Organization. Artificial intelligence-related health research: ethics review and oversight. 21 July 2026. ISBN 978-92-4-012407-3. <a href="https://www.who.int/publications/i/item/9789240124073" target="_blank" rel="noopener noreferrer">Original source</a>.</li>
    <li id="ref19">International Committee of Medical Journal Editors. Recommendations: Use of AI by Authors. <a href="https://www.icmje.org/recommendations/browse/artificial-intelligence/ai-use-by-authors.html" target="_blank" rel="noopener noreferrer">Original source</a>.</li>
    <li id="ref20">OpenAI. Agents SDK: Integrations and observability. <a href="https://developers.openai.com/api/docs/guides/agents/integrations-observability" target="_blank" rel="noopener noreferrer">Original source</a>.</li>
  </ol>
</article>
  `,
};

export default article;
