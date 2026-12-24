# ScoutDeck --- Project Architecture & 10-Week Development Roadmap

> **A unified football intelligence platform combining competition data,
> player analytics, transfer-market insights, AI-assisted scouting and
> computer-vision analysis.**

  -----------------------------------------------------------------------
  Project detail                      Description
  ----------------------------------- -----------------------------------
  Project                             ScoutDeck

  Internship                          TBI-GEU Winter Internship 2026 ---
                                      AI-Assisted Full Stack Web
                                      Development

  Duration                            21 December 2026 -- 28 February
                                      2027

  Frontend                            React + Vite + Tailwind CSS

  Backend                             Node.js + Express

  Database                            MongoDB Atlas + Mongoose

  Authentication                      JWT + bcrypt

  AI                                  Gemini API

  ML / Computer vision                Python, scikit-learn and YOLO

  Deployment                          Vercel + Render
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 1. Project Overview

ScoutDeck is a football intelligence web application initially focused
on Europe's Big Five leagues: Premier League, La Liga, Bundesliga, Serie
A and Ligue 1.

The platform combines seven navigation areas into five connected product
capabilities:

1.  **Football Centre:** dashboard, live scores, fixtures, standings,
    league pages and club profiles.
2.  **Player Intelligence:** searchable player database, profiles,
    biographies, career timelines, statistics and transfer histories.
3.  **Performance Analytics:** recent-form analysis, last-five-match
    assessments, position-aware metrics, visualisations, leaderboards
    and player comparisons.
4.  **Transfer Intelligence:** market-value history, machine-learning
    valuation estimates, recruitment-gap analysis and comparable-player
    recommendations.
5.  **AI Scout & ScoutVision:** natural-language scouting, AI-generated
    reports and recommendations, PDF exports, plus YOLO-based
    player/ball detection, tracking and heatmaps.

Public visitors can browse core football data and analytics without an
account. Authentication is reserved for personalised features such as
saved players, watchlists and AI Scout access.

The 10-week target is a stable, deployed full-stack application with a
working AI API feature and a clearly demonstrated computer-vision
prototype---not a production-grade data platform covering every possible
metric.

## 2. Product Principles and Scope

### Product principles

-   **Public-first browsing:** core football pages and data are
    accessible without login.
-   **Data-backed analysis:** statistics and recommendations must be
    based on stored or retrieved football data.
-   **Source awareness:** retain provider identifiers and timestamps
    where practical.
-   **Honest data handling:** unavailable values remain unavailable;
    never fabricate statistics, lineups, injuries, transfer fees or
    market values.
-   **Clear estimates:** model-generated valuations are labelled as
    estimates, not official market values.
-   **Contextual comparisons:** use per-90-minute metrics and account
    for minutes, position and competition where possible.
-   **Secure integrations:** API keys and secrets stay on the server.
-   **Modular implementation:** separate frontend, backend and Python
    responsibilities.

### Scope priorities

  -----------------------------------------------------------------------
  Priority                Scope                   Expected treatment
  ----------------------- ----------------------- -----------------------
  P0                      Repository, responsive  Must work reliably
                          frontend, backend API,  
                          database, deployment    

  P1                      Football Centre, player Core user experience
                          pages, leagues and      
                          clubs                   

  P2                      Analytics, form,        Implement with
                          comparisons and charts  available data

  P3                      Valuation and           Demonstrable baseline
                          recruitment             
                          recommendations         

  P4                      Gemini-powered AI Scout Required AI API feature
                          and reports             

  P5                      YOLO detection,         Controlled prototype
                          tracking and heatmaps   
  -----------------------------------------------------------------------

### Explicit limitations

-   Data coverage differs by league, season and endpoint. Verify
    coverage before promising a field.
-   A football API may not provide comprehensive historical market
    values or transfer fees. Use permitted sources or label fields
    unavailable.
-   YOLO detects objects; detection alone does not identify a player's
    real-world identity or reliably infer tactical intent.
-   Start ScoutVision with anonymous tracking IDs and a controlled
    sample clip. User-uploaded video is not a dependency for the first
    release.
-   A valuation model requires suitable labelled data. If reliable data
    is insufficient, demonstrate a baseline and document its
    limitations.
-   AI Scout must retrieve platform data before generating factual
    scouting output. The language model is not the source of football
    statistics.

## 3. Technical Architecture

### 3.1 High-level system

``` text
                         USERS
                           |
                           v
                 REACT + VITE FRONTEND
                  Tailwind CSS / Recharts
                           |
                      HTTPS REST API
                           |
                           v
                  NODE.JS + EXPRESS API
             +-------------+---------------+
             |             |               |
             v             v               v
        MONGODB ATLAS  FOOTBALL DATA API  GEMINI API
          Mongoose       Provider data     AI Scout
             |
             v
       Users, football records,
       saved items and reports

              NODE / EXPRESS BACKEND
                       |
                Internal API calls
                       |
                       v
                  PYTHON FASTAPI
                +------+------+
                |             |
                v             v
           SCIKIT-LEARN      YOLO
           Valuation       Detection /
             model          tracking
```

### 3.2 Frontend

**Technology:** React, Vite, Tailwind CSS, React Router, Axios or Fetch,
Recharts.

Responsibilities: - Render dashboard, player, league, club, analytics
and transfer pages. - Provide responsive navigation, search, filters,
tables, charts and reusable components. - Call backend endpoints through
a central API client. - Maintain authentication state for protected
features. - Show loading, empty, error and unavailable-data states. -
Keep provider credentials out of browser code.

Suggested organisation:

``` text
frontend/
└── src/
    ├── assets/
    ├── components/
    │   ├── common/
    │   ├── dashboard/
    │   ├── players/
    │   ├── clubs/
    │   ├── analytics/
    │   └── charts/
    ├── pages/
    ├── services/
    ├── context/
    ├── hooks/
    ├── routes/
    ├── utils/
    ├── App.jsx
    ├── main.jsx
    └── index.css
```

### 3.3 Backend

**Technology:** Node.js, Express and Mongoose.

Responsibilities: - Expose REST endpoints for the frontend. - Validate
requests and centralise error handling. - Connect to MongoDB Atlas. -
Integrate the selected football data provider. - Apply authentication
and authorisation to user-specific features. - Retrieve and prepare
factual data for AI Scout. - Call Python endpoints for valuation and
ScoutVision tasks. - Keep secrets and provider credentials server-side.

Suggested organisation:

``` text
backend/
└── src/
    ├── config/
    ├── models/
    ├── controllers/
    ├── routes/
    ├── services/
    ├── middleware/
    ├── utils/
    ├── app.js
    └── server.js
```

### 3.4 Python services

**Technology:** Python, FastAPI, scikit-learn and YOLO.

Responsibilities: - Expose narrowly scoped internal endpoints for ML and
computer-vision tasks. - Train and run a baseline market-value
prediction model. - Run player/ball detection on selected sample
footage. - Track detected objects across frames and generate approximate
movement paths. - Produce heatmap or pitch-position visualisation
data. - Return structured results to the Node backend.

Suggested organisation:

``` text
ai-services/
├── valuation/
│   ├── train.py
│   ├── predict.py
│   └── model/
├── scoutvision/
│   ├── detect.py
│   ├── track.py
│   └── heatmap.py
├── main.py
└── requirements.txt
```

Introduce the Python service when its first use case is ready. Do not
build a complex microservice platform in advance.

### 3.5 Initial database collections

Refine the exact schema after confirming the selected provider's data
model and coverage.

  Collection       Purpose
  ---------------- ------------------------------------------------------------
  `users`          Account credentials, profile and preferences
  `leagues`        Competition metadata and provider identifiers
  `clubs`          Club metadata, league association and provider identifiers
  `players`        Player identity, profile and current club reference
  `matches`        Fixtures, results, lineups and match metadata
  `playerstats`    Player statistics by season, match or competition
  `transfers`      Available player transfer records
  `valuations`     Historical values and model estimates, kept distinct
  `savedplayers`   User watchlists and saved players
  `scoutreports`   AI reports and source-data references

Design considerations: - Use stable provider IDs as external
identifiers; names are not unique. - Index frequently searched
identifiers and filters. - Store source/provider metadata and timestamps
for imported data. - Use references or embedded documents according to
access patterns. - Hash passwords; never store plaintext credentials. -
Do not persist generated AI claims as verified football facts.

### 3.6 Initial API route groups

  ----------------------------------------------------------------------------------
  Route group             Example endpoint                   Responsibility
  ----------------------- ---------------------------------- -----------------------
  Health                  `GET /api/health`                  Service status

  Auth                    `POST /api/auth/register`          Account creation

  Auth                    `POST /api/auth/login`             Login and token issue

  Dashboard               `GET /api/dashboard`               Dashboard data

  Players                 `GET /api/players`                 Search and filter
                                                             players

  Players                 `GET /api/players/:id`             Player profile

  Clubs                   `GET /api/clubs/:id`               Club profile

  Leagues                 `GET /api/leagues/:id`             League details and
                                                             standings

  Matches                 `GET /api/matches`                 Fixtures and results

  Analytics               `GET /api/analytics/players/:id`   Player analytics

  Analytics               `POST /api/analytics/compare`      Compare players

  Transfers               `GET /api/transfers`               Transfer and market
                                                             data

  Valuation               `POST /api/valuation/predict`      Request model estimate

  AI Scout                `POST /api/scout/query`            Data-grounded scouting

  AI Scout                `POST /api/scout/reports`          Generate and save
                                                             report

  ScoutVision             `POST /api/scoutvision/analyze`    Analyse supported
                                                             sample footage
  ----------------------------------------------------------------------------------

The Week 4 programme milestone requires at least six working REST
endpoints. This table is a target catalogue, not a claim that all
endpoints exist at project start.

------------------------------------------------------------------------

## 4. Ten-Week Development Roadmap

The sequence follows the TBI-GEU Full Stack internship programme. Each
week includes the programme theme, ScoutDeck implementation work, topics
to study, deliverables and completion criteria.

## Week 1 --- Orientation, Project Definition and Repository Setup

**Dates:** 21--27 December 2026\
**Programme theme:** Orientation & Project Setup

### Objectives

-   Finalise the product idea, target users and realistic 10-week scope.
-   Configure the local development environment.
-   Initialise the GitHub repository.
-   Obtain Project Brief approval from the Point of Contact (PoC).

### ScoutDeck work

1.  Finalise the 180--200-word Project Brief.
2.  Define the five core product capabilities and boundaries.
3.  Create the GitHub repository.
4.  Add `README.md`, `.gitignore`, `.env.example` and initial
    `/frontend` and `/backend` folders.
5.  Make a meaningful first commit.
6.  Install and verify Node.js, Git, VS Code and recommended extensions.
7.  Create the initial architecture and feature backlog.

### Topics to learn

-   Full-stack application architecture.
-   Client, server and database responsibilities.
-   Node.js and npm fundamentals.
-   Git, GitHub, repositories, commits and branches.
-   Environment variables and secret management.
-   Writing a scoped project brief.
-   Using GitHub Copilot or Cursor responsibly.

### Deliverables

-   Approved Project Brief.
-   Public GitHub repository, or repository shared with the PoC.
-   README with project name, one-line description, tech stack and
    `Setup — coming soon`.
-   `.gitignore` including `node_modules/`, `.env`, `.DS_Store`, `dist/`
    and `.next/`.
-   Basic frontend/backend folder structure.
-   Screenshot or link showing meaningful commit history.

### Completion criteria

-   The PoC has approved the Project Brief.
-   The repository is accessible to the evaluator and contains the
    required initial structure.
-   Development tools are installed and working.

**Programme gate:** Week 2 should not begin until the Project Brief is
approved. If changes are requested, resubmit within the stated 24-hour
feedback window.

## Week 2 --- Frontend Foundations and Wireframing

**Dates:** 28 December 2026 -- 3 January 2027\
**Programme theme:** Frontend Foundations

### Objectives

-   Plan application screens before detailed implementation.
-   Create a running React frontend.
-   Establish routing and the main page skeleton.

### ScoutDeck work

1.  Create the React + Vite application.
2.  Install and configure Tailwind CSS and React Router.
3.  Establish the global layout and navigation.
4.  Create page shells for Dashboard, Players, Player Profile, Leagues,
    Clubs, Club Profile, Analytics, Transfer Market, AI Scout and
    ScoutVision.
5.  Create low- or medium-fidelity wireframes in Figma.
6.  Add placeholder layouts and sample UI states; label demonstration
    data clearly.

### Topics to learn

-   Semantic HTML.
-   CSS layout: Flexbox and Grid.
-   Responsive design fundamentals.
-   React components and JSX.
-   Props and component composition.
-   React Router and route configuration.
-   Vite project structure and npm scripts.
-   Tailwind utility classes.
-   Basic Figma wireframing and design hierarchy.

### Deliverables

-   Figma Wireframes PDF.
-   Frontend skeleton running locally.
-   Core routes and page shells.
-   GitHub commit history.
-   Screenshot pack showing the running frontend.

### Completion criteria

-   Frontend starts locally without errors.
-   Main routes render the correct page shells.
-   Wireframes cover the primary user journeys.

## Week 3 --- UI/UX and Reusable Component Design

**Dates:** 4--10 January 2027\
**Programme theme:** UI/UX & Component Design

### Objectives

-   Turn wireframes into a consistent visual system.
-   Build reusable components.
-   Make the application responsive and themeable.

### ScoutDeck work

1.  Define typography, spacing, colours and design tokens.
2.  Build navbar, sidebar, search bar, filters, cards, tables, tabs and
    loaders.
3.  Create reusable player, club, match and statistic cards.
4.  Create chart containers and empty/loading/error states.
5.  Implement the responsive dashboard and player listing screen.
6.  Implement dark and light themes.
7.  Use realistic sample data only when clearly identified as
    demonstration data.

### Topics to learn

-   UI/UX fundamentals and visual hierarchy.
-   Reusable React components.
-   Props, state and event handling.
-   React `useState` and `useEffect`.
-   React Context for shared theme state.
-   Tailwind responsive breakpoints.
-   Accessible forms, buttons and navigation.
-   Chrome DevTools for responsive inspection.
-   Component reuse and separation of concerns.

### Deliverables

-   Reusable component library.
-   Responsive screenshots PDF.
-   Dark/light mode demonstration.
-   Updated GitHub commits.

### Completion criteria

-   Core screens adapt to desktop and mobile widths.
-   Shared UI elements are reusable rather than duplicated.
-   Theme switching works across the main interface.

## Week 4 --- Backend Foundations and REST API Development

**Dates:** 11--17 January 2027\
**Programme theme:** Backend & API Development

### Objectives

-   Build the Express backend.
-   Learn REST API design.
-   Connect React to the backend.

### ScoutDeck work

1.  Initialise Node.js + Express.
2.  Configure environment variables and a health-check endpoint.
3.  Create route, controller, service and middleware layers.
4.  Implement at least six working REST endpoints.
5.  Create initial endpoints for players, clubs, leagues, matches and
    dashboard data.
6.  Use temporary in-memory or controlled mock data for this milestone.
7.  Connect frontend services using Axios or Fetch.
8.  Test requests using Postman or Thunder Client.

### Topics to learn

-   Node.js runtime and modules.
-   Express application setup.
-   HTTP methods and status codes.
-   REST API conventions.
-   Request parameters, query strings and request bodies.
-   Controllers, routes and services.
-   Middleware and error handling.
-   CORS.
-   Async/await and Promises.
-   Postman or Thunder Client.
-   Fetch/Axios and frontend-backend communication.

### Deliverables

-   Working REST API with at least six endpoints.
-   Postman/Thunder Client collection export.
-   Frontend connected to backend.
-   Screenshots proving API communication.

### Completion criteria

-   At least six endpoints return appropriate responses.
-   API can be tested independently through Postman.
-   At least one frontend screen retrieves data from Express.
-   Data may remain in memory during this week, as specified by the
    programme.

## Week 5 --- Database Design and Persistent Data

**Dates:** 18--24 January 2027\
**Programme theme:** Database Design & Management

### Objectives

-   Introduce MongoDB Atlas.
-   Design the initial database schema.
-   Replace temporary data with persistent operations.

### ScoutDeck work

1.  Create a MongoDB Atlas database and connect through Mongoose.
2.  Design schemas for users, leagues, clubs, players and matches.
3.  Add player statistics and transfer records where data supports them.
4.  Implement CRUD operations for selected core resources.
5.  Integrate the selected football data provider through a backend
    service.
6.  Import or seed a controlled set of league, club and player records.
7.  Record source identifiers and data timestamps.
8.  Handle missing or incomplete provider data.
9.  Create a database schema diagram.

### Topics to learn

-   Database fundamentals and document databases.
-   MongoDB databases, collections and documents.
-   MongoDB Atlas setup and access control.
-   Mongoose schemas, models and validation.
-   CRUD: Create, Read, Update and Delete.
-   ObjectId and document relationships.
-   Indexes and query filters.
-   Embedding versus referencing.
-   API data ingestion and mapping.
-   Environment configuration and database security.

### Deliverables

-   Database integration.
-   Schema diagram.
-   CRUD verification screenshots.
-   Month-1 reflection video (5--7 minutes): work completed, one major
    technical challenge and goals for Weeks 5--9.

### Completion criteria

-   Backend connects to MongoDB Atlas.
-   Selected records persist after server restarts.
-   CRUD operations are demonstrated.
-   Schema diagram reflects the implementation.

## Week 6 --- Authentication and Application Security

**Dates:** 25--31 January 2027\
**Programme theme:** Authentication & Security

### Objectives

-   Implement secure registration and login.
-   Protect user-specific functionality.
-   Keep public football browsing accessible without login.

### ScoutDeck work

1.  Create the User model and validation rules.
2.  Implement registration and login endpoints.
3.  Hash passwords with bcrypt.
4.  Issue and verify JWTs.
5.  Add authentication middleware.
6.  Protect AI Scout and user-specific saved items/reports.
7.  Keep public dashboard, player, league, club and analytics routes
    public.
8.  Add logout/token handling and clear authentication errors.
9.  Test protected and public routes.

### Topics to learn

-   Authentication versus authorisation.
-   Password hashing and salting.
-   bcrypt.
-   JWT structure and verification.
-   Protected routes.
-   Middleware-based access control.
-   Input validation and sanitisation.
-   CORS and basic web security.
-   Environment secrets.
-   Authentication failure cases.

### Deliverables

-   Working authentication system.
-   Auth-flow test screenshots.
-   Postman authentication collection.

### Completion criteria

-   A user can register and log in.
-   Passwords are stored as hashes, never plaintext.
-   Protected endpoints reject unauthenticated requests.
-   Public football browsing does not require an account.
-   User-specific data is scoped to the authenticated user.

## Week 7 --- AI API Integration: AI Scout

**Dates:** 1--7 February 2027\
**Programme theme:** AI API Integration

### Objectives

-   Integrate a real AI API into ScoutDeck.
-   Build a useful AI-assisted scouting workflow.
-   Ensure AI uses platform data rather than inventing football facts.

### ScoutDeck work

1.  Configure the Gemini API key on the backend.
2.  Build an `aiScoutService` that receives a user query.
3.  Retrieve relevant player, club, statistics and valuation data.
4.  Construct a controlled prompt using retrieved context.
5.  Implement natural-language player discovery and player comparison.
6.  Generate a structured scouting report with strengths, weaknesses and
    statistical evidence.
7.  Add caveats when data is incomplete.
8.  Store generated reports for authenticated users.
9.  Create `PROMPTS.md` documenting prompt versions, expected inputs and
    output structure.
10. Conduct a peer code review and resolve or document feedback.

### Topics to learn

-   LLMs and generative AI APIs.
-   Gemini API request/response structure.
-   API keys and server-side secret management.
-   Prompt engineering.
-   System instructions and contextual grounding.
-   Retrieval-augmented generation (RAG) fundamentals.
-   Structured JSON outputs.
-   Token limits, latency and API error handling.
-   Hallucinations and factual verification.
-   Peer code review and GitHub pull requests.

### Deliverables

-   Live AI feature inside ScoutDeck.
-   Demo screenshot and GitHub commit.
-   `PROMPTS.md`.
-   Mandatory peer code review with comments linked to the reviewed
    repository.

### Completion criteria

-   An authenticated user can submit a scouting query.
-   Backend retrieves relevant platform data before calling Gemini.
-   AI returns a structured response.
-   Missing statistics are not fabricated.
-   Peer review is completed and documented.

**Mandatory programme activity:** Peer code review must be completed
during this week.

## Week 8 --- Frontend Integration, Analytics and Product Polish

**Dates:** 8--14 February 2027\
**Programme theme:** Frontend Integration & Polish

### Objectives

-   Connect frontend modules to real backend data.
-   Complete primary user journeys.
-   Improve reliability, responsive behaviour and error handling.

### ScoutDeck work

1.  Connect dashboard, players, player profiles, leagues and clubs to
    backend endpoints.
2.  Integrate player statistics, recent form and available match
    information.
3.  Build player comparison screens and visualisations using Recharts.
4.  Connect transfer-market views to available transfer and valuation
    records.
5.  Connect AI Scout to the live AI endpoint.
6.  Add search, filters and pagination or controlled result limits.
7.  Improve loading, empty, error and unavailable-data states.
8.  Verify API requests through Chrome DevTools Network tab.
9.  Begin ScoutVision with a controlled sample clip if core integration
    is stable.
10. Prepare a test report and fix high-priority defects.

### Topics to learn

-   Frontend-backend integration patterns.
-   React state and effect management.
-   API loading and error states.
-   Search, filtering and pagination.
-   Recharts and data visualisation.
-   Browser Network tab and request debugging.
-   Responsive UI testing.
-   Component and integration testing.
-   Basic performance optimisation.
-   Accessibility and usability checks.

### Deliverables

-   Fully connected frontend.
-   Frontend completion screenshots.
-   Network tab verification screenshot.
-   Test Report PDF.

### Completion criteria

-   Main screens use backend data rather than hardcoded placeholders.
-   Primary user journeys work from navigation to data display.
-   API failures and empty data do not break the interface.
-   Application is ready for deployment.

## Week 9 --- Deployment and Public Go-Live

**Dates:** 15--21 February 2027\
**Programme theme:** App Deployment & Go-Live

### Objectives

-   Deploy the application publicly.
-   Configure production environment variables.
-   Test the live application and document deployment.

### ScoutDeck work

1.  Deploy React frontend to Vercel.
2.  Deploy Express backend to Render.
3.  Configure MongoDB Atlas production access and credentials.
4.  Configure frontend API base URL and backend CORS.
5.  Configure Gemini and football provider API keys securely.
6.  Deploy Python only if stable and needed for the public
    demonstration; otherwise keep a documented, reproducible prototype.
7.  Test public and authenticated routes on the deployed application.
8.  Verify mobile and desktop behaviour.
9.  Capture deployment and live application screenshots.
10. Collect peer testing feedback and resolve critical issues.

### Topics to learn

-   Production versus development environments.
-   Vercel deployment.
-   Render deployment.
-   Hosting environment variables.
-   Build and start commands.
-   CORS and production API URLs.
-   MongoDB Atlas production access.
-   Deployment logs and debugging.
-   Basic monitoring and uptime checks.
-   Production smoke testing.

### Deliverables

-   **Live Public App URL --- mandatory.**
-   Deployment documentation.
-   Peer testing feedback.
-   Deployment screenshots PDF.

### Completion criteria

-   Public URL opens without evaluator login.
-   Frontend and backend communicate in production.
-   Database access and essential integrations work.
-   Core public and protected flows have been smoke-tested.

**Mandatory programme checkpoint:** Missing the live public application
URL in Week 9 means the certificate requirement is not met.

## Week 10 --- Capstone, Testing and Portfolio Completion

**Dates:** 22--28 February 2027\
**Programme theme:** Capstone & Portfolio

### Objectives

-   Stabilise the deployed application.
-   Complete documentation and testing.
-   Present ScoutDeck as a professional portfolio project.

### ScoutDeck work

1.  Resolve critical defects found during peer testing.
2.  Verify deployed dashboard, player discovery, profiles, analytics and
    AI Scout.
3.  Finalise transfer intelligence baseline and label estimates clearly.
4.  Complete a controlled ScoutVision demonstration if feasible:
    -   Player and ball detection.
    -   Anonymous object tracking.
    -   Movement paths.
    -   Approximate heatmaps.
5.  Document limitations, data coverage and future improvements.
6.  Finalise README with overview, screenshots, architecture, stack,
    setup and deployment.
7.  Verify `.env.example` and ensure no secrets or unnecessary generated
    files are committed.
8.  Record a five-minute project demonstration.
9.  Prepare the final three links and self-assessment.

### Topics to learn

-   End-to-end and regression testing.
-   Debugging production issues.
-   Technical documentation.
-   GitHub release and repository hygiene.
-   Demonstrating a software product.
-   Explaining architectural decisions and trade-offs.
-   Presenting limitations honestly.
-   Portfolio communication.

### Deliverables

-   Final GitHub repository with README.
-   Five-minute demo video.
-   Three required links: live application, GitHub repository and demo
    video.
-   Self-assessment against programme outcomes.
-   Final Week 10 PDF.

### Completion criteria

-   Live app and repository are accessible.
-   README explains how the project works and how to run it.
-   Five-minute demonstration shows the real application.
-   All three links are included in the final submission.
-   Self-assessment is completed.

**Mandatory programme checkpoint:** Final repository, README, demo video
and three links are required for certificate verification.

------------------------------------------------------------------------

## 5. Week-by-Week Summary

  ------------------------------------------------------------------------
  Week              Dates             Main focus        Primary evidence
  ----------------- ----------------- ----------------- ------------------
  1                 21--27 Dec        Project           Approved brief +
                                      definition and    repository
                                      GitHub            

  2                 28 Dec--3 Jan     Frontend          Figma wireframes +
                                      foundations       running frontend

  3                 4--10 Jan         UI/UX and         Component
                                      components        library +
                                                        responsive/theme
                                                        demo

  4                 11--17 Jan        Backend and REST  6+ endpoints +
                                      APIs              Postman + frontend
                                                        connection

  5                 18--24 Jan        MongoDB and CRUD  Database +
                                                        schema + CRUD
                                                        proof + reflection

  6                 25--31 Jan        Authentication    Working auth +
                                      and security      protected routes

  7                 1--7 Feb          Gemini AI         Live AI feature +
                                      integration       PROMPTS.md + peer
                                                        review

  8                 8--14 Feb         Integration and   Connected
                                      polish            frontend + test
                                                        report

  9                 15--21 Feb        Deployment        Live public URL +
                                                        deployment
                                                        evidence

  10                22--28 Feb        Capstone and      Final repo +
                                      portfolio         README + 5-min
                                                        demo + 3 links
  ------------------------------------------------------------------------

## 6. Recommended Product Implementation Order

The internship schedule determines the learning and submission sequence.
Within that sequence, implement product capabilities in this order:

1.  **Foundation:** repository, app shell, routing, API and database.
2.  **Football Centre:** dashboard, leagues, clubs, fixtures and
    standings.
3.  **Player Intelligence:** player search, filters and detailed
    profiles.
4.  **Performance Analytics:** player statistics, recent form,
    comparisons and charts.
5.  **Transfer Intelligence:** transfer records, value history and
    baseline valuation model.
6.  **AI Scout:** grounded natural-language discovery, comparison and
    scouting reports.
7.  **ScoutVision:** controlled YOLO detection and tracking
    demonstration.

This order creates a dependency chain: AI Scout needs reliable platform
data, analytics needs consistent player and match records, and
ScoutVision should not delay the required full-stack application.

## 7. Data Provider and Data Quality Plan

Select a football data provider only after testing the coverage required
by ScoutDeck.

### Provider evaluation checklist

-   Big Five league and season coverage.
-   Fixtures, results and standings.
-   Club and player identifiers.
-   Squad and player profile coverage.
-   Player statistics by season and match.
-   Lineups and match events.
-   Transfer history and injury information.
-   Historical data availability.
-   Request limits, pricing, caching rules and licensing.
-   Permitted storage and display of provider data.

### Data quality rules

-   Store provider ID and source timestamp where practical.
-   Separate provider-reported market values from model estimates.
-   Never infer missing values.
-   Indicate when data was last updated.
-   Handle partial provider responses gracefully.
-   Do not imply every metric is available for every league or match.
-   Respect provider rate limits and terms of service.

## 8. Security, Reliability and Engineering Standards

-   Keep secrets in environment variables.
-   Commit `.env.example`, never real `.env` files.
-   Hash passwords using bcrypt.
-   Protect user-specific endpoints with server-side authentication.
-   Validate incoming request data.
-   Centralise error handling.
-   Use consistent HTTP status codes and response structures.
-   Apply sensible request limits and pagination.
-   Do not trust client-side role or ownership claims.
-   Keep AI and football provider API calls on the backend.
-   Log useful operational errors without exposing credentials or
    private data.
-   Do not claim a feature or test is complete until it has been run and
    verified.
-   Make incremental commits with descriptive messages.
-   Keep the application runnable after each milestone.

## 9. Testing Strategy

  -----------------------------------------------------------------------
  Area                                What to verify
  ----------------------------------- -----------------------------------
  Frontend                            Routes, responsive layouts, loading
                                      and error states

  Backend                             Endpoint status codes, validation
                                      and error handling

  Database                            CRUD operations, relationships and
                                      persistence

  Authentication                      Registration, login, invalid
                                      credentials and protected endpoints

  Football data                       Provider errors, missing fields,
                                      source timestamps and rate limits

  Analytics                           Correct calculations, per-90
                                      metrics and comparison context

  Valuation                           Dataset quality, prediction output
                                      and documented limitations

  AI Scout                            Grounded context, structured
                                      output, missing-data handling and
                                      API failures

  ScoutVision                         Detection output, tracking
                                      continuity and reproducible sample
                                      video

  Deployment                          Public URL, production API,
                                      environment variables and database
                                      connectivity
  -----------------------------------------------------------------------

Capture testing evidence during the relevant week rather than recreating
it at the end.

## 10. Project Documentation and Repository Standards

Recommended root structure:

``` text
ScoutDeck/
├── frontend/
├── backend/
├── ai-services/
├── docs/
│   ├── architecture.md
│   ├── database-schema.md
│   ├── api-documentation.md
│   ├── data-provider-notes.md
│   └── deployment.md
├── PROMPTS.md
├── README.md
├── .gitignore
└── .env.example
```

Documentation should be updated as implementation evolves. This
architecture document is the plan; source code and verified behaviour
remain the source of truth.

### Git commit examples

-   `chore: initialise ScoutDeck repository structure`
-   `feat(frontend): add application routes and dashboard shell`
-   `feat(api): add player and league endpoints`
-   `feat(database): add player and club models`
-   `feat(auth): implement JWT registration and login`
-   `feat(ai): add data-grounded scouting endpoint`
-   `fix(deploy): configure production API connection`
-   `docs: add setup and deployment instructions`

## 11. Final Definition of Success

By the end of the 10-week programme, ScoutDeck should have:

-   A public, responsive React application.
-   A functioning Express REST API with the required API milestone
    completed.
-   MongoDB-backed persistent data.
-   Public football browsing across implemented competition coverage.
-   Player discovery and detailed player pages.
-   Meaningful player analytics and comparisons.
-   Transfer intelligence with clearly labelled valuation estimates.
-   A working Gemini-powered AI Scout grounded in platform data.
-   A controlled YOLO-based ScoutVision demonstration, if core
    milestones remain on schedule.
-   Secure authentication for personalised features.
-   A publicly deployed application.
-   A documented GitHub repository and five-minute demonstration video.

The project should be judged by the reliability and coherence of the
working product, not by the number of screens or technologies listed.

**Build a connected football intelligence product---not seven
disconnected pages or a collection of impressive-looking demos.**

## 12. Internship Submission Reference

This roadmap incorporates the TBI-GEU programme requirements:

-   One weekly PDF submission, following the programme's naming
    convention.
-   Evidence should include screenshots, links, logs or other proof
    appropriate to the deliverable.
-   Weekly submissions are evaluated on completeness, quality, evidence,
    timeliness and learning outcomes.
-   Week 7 peer code review is mandatory.
-   Week 9 live public application URL is mandatory.
-   Week 10 final repository, README, five-minute demo video, three
    links and self-assessment are mandatory.
-   Week 1 Project Brief approval is a gate before Week 2.

Refer to the official TBI-GEU Week 1 checklist and Full Stack Domain
Orientation PDF for exact submission instructions, deadlines and any
updates communicated by the programme or PoC.
