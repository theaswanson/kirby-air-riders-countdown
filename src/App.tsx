import Countdown from "react-countdown";
import "./App.css";
import image from "./assets/kirby.png";

function App() {
  return (
    <>
      <div>
        <img src={image} className='logo kirby' alt='Kirby' />
      </div>

      <div className='card'>
        <Countdown
          date={new Date(2025, 10, 20, 3)}
          renderer={({ days, hours, minutes, seconds, completed }) => {
            if (completed) {
              return <h1>The game is live! Go play!</h1>;
            }

            const displayDays = days > 0;
            const displayHours = hours > 0;
            const displayMinutes = minutes > 0;

            const countdown: string[] = [];

            if (displayDays) {
              countdown.push(`${days} ${days === 1 ? "day" : "days"}`);
            }

            if (displayHours) {
              countdown.push(`${hours} ${hours === 1 ? "hour" : "hours"}`);
            }

            if (displayMinutes) {
              countdown.push(
                `${minutes} ${minutes === 1 ? "minute" : "minutes"}`
              );
            }

            countdown.push(
              `${seconds} ${seconds === 1 ? "second" : "seconds"}`
            );

            return (
              <>
                <h1>Kirby Air Riders releases in</h1>
                <h1 style={{ fontSize: "32px" }}>{countdown.join(", ")}</h1>
              </>
            );
          }}
        ></Countdown>
      </div>
    </>
  );
}

export default App;
