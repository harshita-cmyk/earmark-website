import './UserResearch.css';

const participantQuotes = [
  "I can tell between two notes which one’s going up and down, but I still couldn’t really tell the magnitude.",
  "Once the information comes in through the pitch, you also kind of forget the previous one.",
  "What is the unit per each change in note?",
];

export default function UserResearch() {
  return (
    <section className="frame user-research" id="user-research" aria-labelledby="user-research-title">
      <header className="user-research-row user-research-opening">
        <h2 id="user-research-title">User Research</h2>
        <p>We used listening tasks and interviews to understand what people can learn from a sonified graph and what context they need to interpret it.</p>
      </header>

      <section className="user-research-row" aria-labelledby="research-participants">
        <h3 id="research-participants">Who we talked to</h3>
        <div>
          <p>Our initial research involved four sighted UCLA undergraduate students, aged 21–22, with varying levels of musical experience and no prior familiarity with sonification.</p>
          <p>Following our initial research and critique sessions, we conducted additional interviews, including an interview with a low-vision participant through our community partnership with Anti-Ableism@UCLA.</p>
        </div>
      </section>

      <section className="user-research-row" aria-labelledby="research-methods">
        <h3 id="research-methods">Research methods</h3>
        <div>
          <p>We conducted semi-structured interviews in three stages.</p>
          <ol className="user-research-methods">
            <li>
              <h4>Background interview</h4>
              <p>We asked participants about their musical experience, familiarity with sonification, and interactions with graphical information.</p>
            </li>
            <li>
              <h4>Auditory comprehension experiment</h4>
              <p>Participants listened to sonified graphs from Apple’s Weather, Stocks, and Health applications and answered questions about trends, numerical values, and patterns.</p>
              <p>Sighted participants simultaneously completed a follow-the-dot game to simulate divided attention. Our low-vision participant completed the listening tasks without the visual game as an accessibility accommodation.</p>
            </li>
            <li>
              <h4>Reflection</h4>
              <p>We asked participants about their comprehension, cognitive load, listening strategies, perceived usefulness, and suggested improvements.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="user-research-row" aria-labelledby="research-findings">
        <h3 id="research-findings">Key research findings</h3>
        <div className="user-research-findings">
          <div>
            <h4>Direction does not communicate magnitude.</h4>
            <p>Participants could generally distinguish rising and falling pitches but struggled to determine the numerical magnitude of changes.</p>
          </div>
          <div>
            <h4>Auditory information is difficult to retain.</h4>
            <p>Participants struggled to remember earlier pitches while processing new information. Divided attention introduced additional challenges.</p>
          </div>
          <div>
            <h4>Context matters.</h4>
            <p>Participants identified starting values, numerical scales, reference notes, and playback control as potentially useful ways to support interpretation.</p>
          </div>
        </div>
      </section>

      <section className="user-research-row" aria-labelledby="research-quotes">
        <h3 id="research-quotes">Participant quotes</h3>
        <div className="user-research-quotes">
          {participantQuotes.map(quote => (
            <figure key={quote}>
              <blockquote><p>“{quote}”</p></blockquote>
              <figcaption>Anonymous research participant</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="user-research-row" aria-labelledby="research-direction">
        <h3 id="research-direction">How our research direction changed</h3>
        <div>
          <p>We initially explored sonification as an alternative to visual graphs in situations requiring divided attention. However, our interviews and critique sessions challenged the assumption that sighted users would prefer auditory representations over familiar visual alternatives.</p>
          <p>This shifted our focus toward blind and low-vision users and the challenges associated with independently interpreting graphical information through sound.</p>
        </div>
      </section>

      <section className="user-research-row" aria-labelledby="research-partnership">
        <h3 id="research-partnership">Community partnership</h3>
        <p>We established a partnership with Anti-Ableism@UCLA to incorporate lived experiences of visual disability into our research and design process.</p>
      </section>
    </section>
  );
}
