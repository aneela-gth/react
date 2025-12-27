import "./style1.css";

function Fstivels() {
  return (
    <div id="festivals">
     

      <div className="main">

        {/* Card 1 */}
        <div className="burger">
          <img src="/bathukamma2.jpg" alt="Rani" width="200px" />
          <h2>Name: Bathukamma</h2>

          <video width="200" controls>
            <source src="/ranirudram.mp4" type="video/mp4" />
          </video>

          <audio controls>
            <source src="/[iSongs.info] 01 - Vachinde.mp3" type="audio/mp3" />
          </audio>

        </div>

        {/* Card 2 */}
        <div className="burger">
          <img src="/fetch.jpeg" alt="Savitribai" width="200px" />
           <h2>Name: Bonalu</h2>
          <video width="200" controls>
            <source src="/chatharapathi.mp4" type="video/mp4" />
          </video>
          <audio controls>
            <source src="/[iSongs.info] 01 - Vachinde.mp3" type="audio/mp3" />
          </audio>

        </div>
         {/* Card 3 */}
        <div className="burger">
          <img src="/christmas.jpg" alt="Savitribai" width="200px" />
          <h2>Name:Christmas </h2>
          <video width="200" controls>
            <source src="/chatharapathi.mp4" type="video/mp4" />
          </video>
          <audio controls>
            <source src="/[iSongs.info] 01 - Vachinde.mp3" type="audio/mp3" />
          </audio>
        </div>
         {/* Card 4 */}
        <div className="burger">
          <img src="/ramajan.webp" alt="Savitribai" width="200px" />
          <h2>Name:Ramzan (Eid-ul-Fitr)</h2>
          <video width="200" controls>
            <source src="/chatharapathi.mp4" type="video/mp4" />
          </video>
          <audio controls>
            <source src="/[iSongs.info] 01 - Vachinde.mp3" type="audio/mp3" />
          </audio>

       
        </div>

      </div>
    </div>
  );
}

export default Fstivels;

