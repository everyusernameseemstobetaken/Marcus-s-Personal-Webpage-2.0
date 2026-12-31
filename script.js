
/* ===== WEBSITE DESIGN ===== */

const style = document.createElement("style");

style.textContent = `
  body {
    margin: 0;
    background: #f0edff;
    font-family: Arial, sans-serif;
    text-align: center;
    color: #242038;
  }

  * {
    box-sizing: border-box;
  }

  .screen {
    width: 90%;
    padding: 40px 0;
    margin: 0 auto;
  }

  h1 {
    font-size: 36px;
  }

  p {
    font-size: 12px;
    line-height: 1.6;
  }

  button {
    padding: 12px 25px;
    background: #7554d8;
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 16px;
    cursor: pointer;
    margin: 10px;
  }

  button:hover {
    background: #5335af;
  }

  img {
    max-width: 100%;
    height: auto;
    border-radius: 15px;
  }


  /* ===== HOME PAGE ===== */

  .home-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 3fr) minmax(0, 1fr);
    grid-template-areas:
      ". intro me"
      "features features features";
    gap: 20px;
    padding: 30px 2%;
    align-items: start;
    width: 100%;
  }

  .home-intro {
    grid-area: intro;
    text-align: center;
    min-width: 0;
  }

  .right-images {
    grid-area: me;
  }

  .side-images {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .side-images img {
    width: 100%;
    height: auto;
    display: block;
  }

  /* Personal photo at the top right */

  .right-images img.me-image {
    width: 25%;
    align-self: flex-start;
  }


  /* ===== HOME PAGE TEXT BOXES ===== */

  .home-features {
    grid-area: features;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
    width: 80%;
    margin: 0 auto;
    align-items: stretch;
  }

  .home-card {
    background: #ffffffb8;
    border: 1px solid #d8cef1;
    border-radius: 12px;
    padding: 18px;
    text-align: center;
    min-width: 0;

    /* Allows the image to sit at the bottom */
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .home-card h3 {
    margin-top: 0;
  }

  .home-card p {
    margin-bottom: 20px;
  }

  /* Images inside the boxes */

  .home-card img {
    display: block;
    width: 85%;
    max-width: 100%;
    height: auto;

    /* Push images to the bottom of each box */
    margin-top: auto;
    margin-left: auto;
    margin-right: auto;
  }


  /* ===== PORTFOLIO ===== */

  .portfolio-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 28%);
    gap: 30px;
    align-items: start;
    width: 100%;
  }

  .portfolio-content {
    text-align: left;
    min-width: 0;
  }

  .portfolio-content h1 {
    text-align: left;
  }

  .portfolio-content h2 {
    text-align: left;
    margin-top: 30px;
  }

  .portfolio-content h3 {
    text-align: left;
    margin-top: 25px;
  }

  .portfolio-content p {
    text-align: left;
    line-height: 1.7;
    margin-bottom: 12px;
  }

  .portfolio-gif {
    text-align: center;
    padding-top: 20px;
  }

  .portfolio-gif img {
    width: 100%;
    max-width: 300px;
    height: auto;
    display: block;
    margin: 0 auto;
  }

  .portfolio-back {
    text-align: center;
    margin-top: 30px;
  }


  /* ===== CV ===== */

  .cv-content {
    width: 90%;
    margin: 0 auto;
    text-align: left;
  }

  .cv-content h2 {
    text-align: center;
    margin-top: 30px;
  }

  .cv-content h3 {
    text-align: left;
  }

  .cv-content p {
    text-align: justify;
  }

  .cv-contact {
    text-align: center !important;
  }


  /* ===== MOBILE AND SMALL SCREENS ===== */

  @media (max-width: 700px) {

    .home-layout {
      grid-template-columns: 1fr;
      grid-template-areas:
        "intro"
        "me"
        "features";
    }

    .home-features {
      grid-template-columns: 1fr;
      width: 100%;
    }

    .home-card img {
      width: 85%;
    }

    .side-images {
      display: flex;
      gap: 10px;
    }

    .portfolio-layout {
      grid-template-columns: 1fr;
    }

    .portfolio-gif {
      padding-top: 0;
    }

    .portfolio-gif img {
      max-width: 100%;
    }

    .cv-content {
      width: 100%;
    }

    .cv-content p {
      text-align: left;
    }

    h1 {
      font-size: 28px;
    }
  }
`;

document.head.appendChild(style);


/* ===== WEBSITE CONTENT ===== */

const app = document.getElementById("app");


/* ===== SCREEN 1: HOME ===== */

function showHome() {
  app.innerHTML = `

    <div class="home-layout">

      <!-- INTRODUCTION IN THE MIDDLE -->

      <div class="home-intro">

        <h1>Welcome to My Personal Website</h1>

        <p>This is my Personal Website</p>

        <button id="Portfolio">View Portfolio</button>
        <button id="CV">View CV</button>
        <button id="About">View About</button>

        <p>
          My name is Marcus I am a recent Graduate of mathematics and statistics looking for a job in data
          Science. I have experience working with insurance companies in the pricing section in which I will Outline
          Some examples, My full portfolio can be viewed on the portfolio tab along with my CV if you wish for further accolades.
        </p>

      </div>


      <!-- PERSONAL PHOTO AT TOP RIGHT -->

      <div class="side-images right-images">

        <img src="./me.jpg" alt="Me" class="me-image">

      </div>


      <!-- TWO TEXT BOXES SIDE BY SIDE -->

      <div class="home-features">


        <!-- BOX 1: GBM TEXT WITH GIF AT THE BOTTOM -->

        <div class="home-card">

          <h3>Picking the best tool for the job</h3>

          <p>
            sometimes this can be trial and error as to the left shows an example of a GBM I fitted to some noisy motor data, sadly the GBM followed the noise not the signal,
            Overfitting made it worse so I created this GIF to illustarte how the gbm got spikier as training increased. A simpler GAM
            suggested a more shallow gradiant line was good enough.
          </p>

          <img
            src="./gbm_anim_lgbm.gif"
            alt="LightGBM model animation"
          >

        </div>


        <!-- BOX 2: FLOCK TEXT WITH CORRELATION IMAGE AT THE BOTTOM -->

        <div class="home-card">

          <h3>Not all data can be taken at face value</h3>

          <p>
            When working for Flock one of my tasks was to do some analysis on Government census data, the deprivation index to be precise.
            This Required not just the importing of the data matching, LSOA codes to postecodes and seeing what variables could be promising
            indicators. I took the the deprevation indicies and looked into how the main score was calculated looking at how it was rated, I
            Then checked to see correlations accross the indecies to see if anything out of the ordinary came up, and to my supprise it did.
            One of the deprivation indecies had a neative corrolation with the other factors yet when calculation the main score it was using
            posotive multiplication which lead to a missrepresentations of the areas most affected by the error causing many high value areas
            as more deprived than in actuallity. I presented my findings to the team, only for a week later there to be an article posted publicly
            sharing the same finding I had concluded.
          </p>

          <img
            src="./SIMD_Correlation_Heatmap.png"
            alt="Correlation analysis chart"
          >

        </div>


      </div>

    </div>
  `;

  document.getElementById("Portfolio")
    .addEventListener("click", showPortfolio);

  document.getElementById("CV")
    .addEventListener("click", showCV);

  document.getElementById("About")
    .addEventListener("click", showAbout);
}


/* ===== SCREEN 2: PORTFOLIO ===== */

function showPortfolio() {
  app.innerHTML = `

    <div class="screen">

      <div class="portfolio-layout">

        <!-- LEFT-ALIGNED PORTFOLIO TEXT -->

        <div class="portfolio-content">

          <h1>Portfolio</h1>

          <h2>Projects & Experience</h2>


          <h3>Data Analysis & Machine Learning</h3>

          <p>• Currently helping on the analysis of a large brokers Motor Fleet business to provide pricing and analytical insights. Exploring the nature and limitations of data which has not been looked at previously.</p>

          <p>• Assisted the pricing of Non-standard motor data for a Broker seeking their own capacity. Noticing the poor relative fit of GBMs over classic models.</p>

          <p>• Insurance Data preparation and cleaning using R and Python readying data for pricing models.</p>

          <p>• Assisted and tested a training course on Insurance Price modelling for new graduate Data Scientists for a small insurer illustrating data cleansing, preparation and model fitting, testing and pruning (GLMs, Generalised Additive Models (GAM) and Gradient Boosting Machines (LightGBM).</p>


          <h3>Internship at Flock Insurance (Insuretech)</h3>

          <p>• Analysed Flock motor courier experience looking at the predictiveness of public domain census data, identifying issues and limitations with deprivation deciles before the publication of an official report.</p>

          <p>• Applied a GAM to Flock data, producing a report explaining the model and how it could be adapted for future use.</p>

          <p>• Built databases and dashboards of an Insurer's competitiveness using DB Browser SQLite and Google Looker for an Insurance Client.</p>

          <p>• Automated the production of Actuarial Results Spreadsheets passing data and creating Excel formulae from R.</p>


          <h3>Academic & Programming Projects</h3>

          <p>• Wrote a university paper exploring the Four Colour Theorem aimed at a lay audience.</p>

          <p>• Completed a Python university assessment on graph connectivity using Jupyter Notebook.</p>

          <p>• Developed a Pac-Man game for A-Level Computer Science, implementing different search algorithms in JavaScript.</p>


          <h3>AI & Technology</h3>

          <p>• Regularly use Claude and ChatGPT to assist with coding and report writing.</p>

          <p>• Strong interest in AI and its practical applications.</p>

          <p>• Built my own PC with dual boot for Windows 11 and Linux.</p>


          <h3>Personal Interests & Achievements</h3>

          <p>• Interested in auctions for gemstones, watches and cars, researching and identifying undervalued items.</p>

          <p>• Explored cryptocurrency markets, finding and exploiting successful trading opportunities with small stakes.</p>

          <p>• Competed in (Xbox) Destiny 2 tournaments, challenges and competitive events individually and in teams with players in other countries.</p>

        </div>


        <!-- RIGHT SIDE GIF -->

        <div class="portfolio-gif">

          <img
            src="./gbm_anim_lgbm.gif"
            alt="LightGBM Model Animation"
          >

        </div>

      </div>


      <div class="portfolio-back">
        <button id="backButton">Go Back</button>
      </div>

    </div>
  `;

  document.getElementById("backButton")
    .addEventListener("click", showHome);
}


/* ===== SCREEN 3: CV ===== */

function showCV() {
  app.innerHTML = `

    <div class="screen">

      <h1>My CV</h1>

      <div class="cv-content">

        <p class="cv-contact">
          Marcus Kelsey | Colchester, Essex |
          <a href="mailto:Marcus.kelsey@tiscali.co.uk">
            Marcus.kelsey@tiscali.co.uk
          </a>
        </p>


        <h2>Personal Summary</h2>

        <p>Graduate BSc in Mathematics with Statistics from Birkbeck with a 2:1. Now seeking employment. I am a detail-oriented person with strong research skills, demonstrated by my work in developing statistical models on insurance data, which I have translated into clear, effective presentations.</p>

        <p>Multifaceted individual with hobbies including Golf (Handicap 8), competitive team and individual gaming in Destiny 2 (tournaments and Day 1 events), and horology, where I have recently joined the Antiquarian Horological Society (AHS).</p>

        <p>Eager to contribute my analytical mindset and organisational skills to meaningful projects.</p>


        <h2>Education</h2>

        <p>BSc Mathematics with Statistics | Birkbeck, University of London | 2026</p>

        <p><strong>Relevant Modules:</strong> Data Science, Calculus 3, Probability, Cryptography</p>


        <h2>Employment History</h2>

        <h3>Data Analytics Intern | Flock Insurance</h3>

        <p>March - April 2025</p>

        <p>• Led a project to improve postcode rating using public-domain deprivation indices.</p>

        <p>• Analysed data in Python and Looker, identifying indices that enhanced rating accuracy.</p>

        <p>• Initiated analysis using Generalised Additive Models (GAMs) and documented methodology.</p>


        <h3>Junior Analyst | RTP Analytical Services Limited</h3>

        <p>May 2023 - Present</p>

        <p>• Developed, tested, and delivered insurance pricing training for a new data science team.</p>

        <p>• Built models using boosting algorithms (LightGBM) and additive/linear approaches.</p>

        <p>• Wrote 1,000+ lines of R to clean, transform, and analyse data, and fit models.</p>

        <p>• Used AI to speed the development of code with libraries I was less familiar with.</p>

        <p>• Produced clear data descriptions and supported model interpretation for training purposes.</p>

        <p>• Worked for a company providing actuarial and statistical consultancy to insurance companies.</p>

        <p>• Manipulated and prepared pricing data using R.</p>

        <p>• Performed household insurance pricing comparison analysis.</p>

        <p>• Used SQL and Looker to merge, clean, and transform raw data into actionable insights.</p>


        <h3>Work Experience | LPTA</h3>

        <p>May - August 2023</p>

        <p>• Automated data entry processes, improving productivity and reducing manual effort.</p>

        <p>• Organised and archived physical files to support transition to digital storage.</p>


        <h2>Core Competencies</h2>

        <h3>Technical Skills</h3>

        <p>Experienced in Excel, R, Python, JavaScript, MS Office Suite, GAM, GBM and GLM models (coded in R and Python), Looker, AI and presenting.</p>


        <h3>Analytical Skills</h3>

        <p>Modelling insurance claims in R with LightGBM for insurance pricing, and basic SQL.</p>


        <h3>Communication Skills</h3>

        <p>Created a presentation on statistical modelling for insurance.</p>


        <h2>Certifications</h2>

        <p>• Excel Training</p>

      </div>


      <div>
        <button id="backButton">Go Back</button>
      </div>

    </div>
  `;

  document.getElementById("backButton")
    .addEventListener("click", showHome);
}


/* ===== SCREEN 4: ABOUT ===== */

function showAbout() {
  app.innerHTML = `

    <div class="screen">

      <h3>A little background</h3>

      <p>
        Hello my name is Marcus I live in Essex with my family.
        We have 2 dogs a pug named Francis and a Greyhound
        named Sydnee, and 4 horses named Vinny, Diablo,
        Fred & Diamond.

        My hobbies include going to the gym and playing video
        games, I used to play golf also but haven't for some time.

        I play 3 main games Minecraft, Destiny 2 & Clash of Clans.

        In Minecraft I boast a 30,000+ day hardcore world
        with terraformed natural terrain and huge imposing castles,
        along with a massive city housing all my various resource farms.

        In Destiny 2 I have an extremely prestigious set of
        achievements including tackling the hardest content
        with fewer people than typically required along with
        competing in various competitions and tournaments.

        In Clash of Clans I sit in Legends 1 the highest league
        whilst using unconventional off meta strategies.

        I have a keen eye for spotting undervalued items and
        have had success in stock and crypto selection along with
        predicting trends on physical assets such as cars and watches,
        where I have a particular interest in horology.
      </p>

      <div>
        <button id="backButton">Go Back</button>
      </div>

      <div class="side-images left-images">

        <img src="./castle.jpg" alt="Minecraft Castle">

        <!-- Add more images here -->

      </div>

    </div>
  `;

  document.getElementById("backButton")
    .addEventListener("click", showHome);
}


/* ===== START WEBSITE ===== */

showHome();
