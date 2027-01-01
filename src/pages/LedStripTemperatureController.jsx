import React from 'react';
import { Link } from 'react-router-dom';
import installed from '../assets/led-strip-temperature/installed.jpg';
import snapCircuitSlider from '../assets/led-strip-temperature/snap-circuit-slider.jpg';
import schematic from '../assets/led-strip-temperature/schematic.png';
import circuitBrainstorm1 from '../assets/led-strip-temperature/circuit-brainstorm-1.jpg';
import layoutC from '../assets/led-strip-temperature/led-strip-temperature-controller-layout-c.jpg';
import circuitBrainstorm2 from '../assets/led-strip-temperature/circuit-brainstorm-2.jpg';
import layout2C from '../assets/led-strip-temperature/led-strip-temperature-controller-layout-2-c.jpg';
import solderedFront from '../assets/led-strip-temperature/soldered-front.jpg';
import solderedBack from '../assets/led-strip-temperature/soldered-back.jpg';
import attinyCloseup from '../assets/led-strip-temperature/attiny-closeup.jpg';
import housing1 from '../assets/led-strip-temperature/housing-1.jpg';
import housing2 from '../assets/led-strip-temperature/housing-2.jpg';
import housing3 from '../assets/led-strip-temperature/housing-3.jpg';
import flickerClip from '../assets/led-strip-temperature/led-strip-flicker.mp4';
import pwmFlicker from '../assets/led-strip-temperature/pwm-flicker.jpg';

function LedStripTemperatureController() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <Link to="/">
        <button>Back to Home</button>
      </Link>
      <h1>LED Strip Temperature Controller</h1>
      <img src={installed} />
      <p>Last edit: December 2026</p>
      <p>Warning: this did not end up being a satisfying or successful project.</p>
      <p>I wanted to add light to a closet using parts I had on-hand.</p>
      <p>The main component here is an RGB LED strip. It's not individually addressable.</p>
      <p>I looked around for supporting components:</p>
      <p>I thought this would be a good opportunity to use an ATtiny 8-bit microcontroller I have. The tricky part is how few pins it has.</p>
      <p>For user input, I needed something that uses very few pins. I could use buttons or a knob, but I wanted to use this slide potentiometer I have from an old electronic snap circuits kit I have. It would just need one GPIO!</p>
      <img src={snapCircuitSlider} width={183} />
      <p>As for getting the ATtiny to toggle the RGB channels of the LED strip, I needed to use transistors.  While blinking one LED off a gpio directly is no problem, a whole strip of them would draw more current than the MCU could source or sink. So this would be the first time I needed to use individual transistors in a circuit.</p>
      <p>BJT transistors are all I had (as opposed to MOSFETs, which I might have preferred); they also came from snap circuit kit components. A problem was that I had two NPN transistors and one PNP transistor, which means I had to learn how both kinds work.</p>
      <p>Then I made a schematic. Even though I'm not making a PCB, doing a schematic in PCB software was still helpful for planning.</p>
      <img src={schematic} />
      <p>The LED strip has four pins: red, green, blue, and a common one. At first I thought the common one was ground, but no, you apply power to that one and turn on a color channel by grounding its pin.</p>
      <p>For the colors that use the NPN transistor, the GPIO needs to output high to turn the LEDs off, and switch to input mode (with no internal pull-up resistors enabled, effectively disconnecting the GPIO) to turn the LEDs on. But for the channel that uses the PNP transistor, in order to turn those LEDs off I needed that GPIO to output low instead of high. It was helpful for me to use a <a href="https://www.falstad.com/circuit/">circuit simulator</a> to confirm this.</p>
      <p>I was really hoping that all three color channels could be on PWM-capable pins, but I couldn't. There are only two PWM channels. This means I'd have to have the colors turn on and off in software, and that's tricky to control the timing well.</p>
      <p>Now it was time for me to start building the circuit. First I had to decide what general layout I would do.</p>
      <img src={circuitBrainstorm1} />
      <p>After laying out the components loosely like this, I planned the physical wiring by drawing on top of the above photo.</p>
      <img src={layoutC} />
      <p>This probably could have worked, but it seemed too cramped and difficult. So I did the process again but on a bigger perf board:</p>
      <img src={circuitBrainstorm2} />
      <img src={layout2C} />
      <p>That looked much easier to solder.</p>
      <img src={solderedFront} />
      <img src={solderedBack} />
      <p>I say "easier", but I still had plenty of trouble.</p>
      <p>Now, for the software, I wondered what the slider should actually do to the LED strip color. There were various possibilities but I decided to make it so the slider adjusts the color temperature shown on the LED strip.</p>
      <p style={{ overflowWrap: 'anywhere' }}>Here's the Arduino code: <a href="https://gist.github.com/jiink/e96a94a8b0bd8a4d6ed118d4598362f5">https://gist.github.com/jiink/e96a94a8b0bd8a4d6ed118d4598362f5</a></p>
      <p>One slight challenge was that this ATtiny25 cannot hold much code at all. It can hold 2 KB of code and has 128 bytes of RAM... it was enough though.</p>
      <img src={attinyCloseup} />
      <p>I also designed a plastic housing for it. I like how it turned out:</p>
      <img src={housing1} />
      <img src={housing2} />
      <img src={housing3} />
      <p style={{ overflowWrap: 'anywhere' }}>You can find the 3D model on Onshape here: <a href="https://cad.onshape.com/documents/cce43c582e36f85952b2483e/w/bfef0e72f6dc993d3beb6d4a/e/d791f29a8645f40a5ab2d590">https://cad.onshape.com/documents/cce43c582e36f85952b2483e/w/bfef0e72f6dc993d3beb6d4a/e/d791f29a8645f40a5ab2d590</a></p>
      <p>Here's the project installed in the closet:</p>
      <img src={installed} />
      <p>It's not good. For one, the slider often times causes this flickering that goes across a huge range of temperature:</p>
      <video controls src={flickerClip} />
      <p>My solution was to make the system lock in the color temperature when a few seconds pass after power-on.</p>
      <p>Secondly, I couldn't get the software PWM to be fast enough. It was enough to not feel flickery, but whenever you dart your eyes around, each led causes these color bars to show up in your vision, and it's very distracting:</p>
      <img src={pwmFlicker} />
      <p>And finally, it was just not getting bright enough to light up the closet very well.</p>
      <p>So in the end, this project would have been better off just soldering one switch to all three color channels. We ended up just putting a lightbulb in there, so I never use the LED strip.</p>
      <button onClick={scrollToTop}>Back to Top</button>
    </div>
  );
}

export default LedStripTemperatureController;
