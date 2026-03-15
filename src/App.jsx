import { useEffect } from 'react';
import './App.css';

function App() {

  useEffect(() => {
    let num = 1;

    for (let i = 1; i <= 5; i++) {
      let row = "";

      for (let j = 1; j <= i; j++) {
        row += num + " ";
        num++;
      }

      console.log(row.trim());
    }
  }, []);

  return (
    <>
      <h2>Check the output - Open the console to see the pattern</h2>

      <h4>Below are my details in case you need them:</h4>

      <table border="1" cellPadding="10">
        <tbody>
          <tr>
            <th>Name</th>
            <td>Salman Shaikh</td>
          </tr>
          <tr>
            <th>Experience</th>
            <td>2.8 Years</td>
          </tr>
          <tr>
            <th>Role</th>
            <td>Frontend Developer</td>
          </tr>
          <tr>
            <th>Major Skills</th>
            <td>React.js / Next.js</td>
          </tr>
          <tr>
            <th>Contact</th>
            <td>8308905017</td>
          </tr>
          <tr>
            <th>Email</th>
            <td>salman.shaikh6877@gmail.com</td>
          </tr>
          <tr>
            <th>Notice Period</th>
            <td>Immediate Joiner</td>
          </tr>
        </tbody>
      </table>
    </>
  );
}

export default App;