import "./style1.css";

function Hestory() {
  return (
    <div id="history">
     

      <div className="main">

        {/* Card 1 */}
        <div className="burger">
          <img src="/Kakatiya-Rulers-exploretelangana.jpg" alt="Rani" width="200px" />
          <h2>Name: Kakatiya dynasty</h2>

          <video width="200" controls>
            <source src="/ranirudram.mp4" type="video/mp4" />
          </video>

          <audio controls>
            <source src="/[iSongs.info] 01 - Vachinde.mp3" type="audio/mp3" />
          </audio>

        </div>

        {/* Card 2 */}
        <div className="burger">
          <img src="/10.Golconda-Fort-Images.jpg" alt="Savitribai" width="200px" />
           <h2>Name: Golconda Fort</h2>
          <video width="200" controls>
            <source src="/chatharapathi.mp4" type="video/mp4" />
          </video>
          <audio controls>
            <source src="/[iSongs.info] 01 - Vachinde.mp3" type="audio/mp3" />
          </audio>

        </div>
         {/* Card 3 */}
        <div className="burger">
          <img src="/entrance_bridge_to_hyderabad_india1.avif" alt="Savitribai" width="200px" />
          <h2>Name:Nizam rule </h2>
          <video width="200" controls>
            <source src="/chatharapathi.mp4" type="video/mp4" />
          </video>
          <audio controls>
            <source src="/[iSongs.info] 01 - Vachinde.mp3" type="audio/mp3" />
          </audio>
        </div>
         {/* Card 4 */}
        <div className="burger">
          <img src="/OIP.webp" alt="Savitribai" width="200px" />
          <h2>Name:charminar (Eid-ul-Fitr)</h2>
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

export default Hestory;

