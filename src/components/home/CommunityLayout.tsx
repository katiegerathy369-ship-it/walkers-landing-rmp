export default function CommunityLayout() {
  return (
    <section id="community-layout" aria-labelledby="cl-heading">
      <div className="cl-container">
        <h2 className="section-header reveal" id="cl-heading">Community Layout</h2>
        <p className="section-sub reveal reveal-delay-1">159 townhomes across 17 buildings in Warner Robins, Georgia</p>
        <div className="cl-map-scroll reveal">
          <div className="cl-map-area">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 355" width="100%" style={{ display: "block" }}>
              <defs></defs>
              {/* Horizontal roads (centered between rows) */}
              {/* Between top row (bottom=87) and middle N (top=140): center=113 */}
              <line className="road" x1="10" y1="113" x2="830" y2="113"></line>
              {/* Between middle S (bottom=262) and bottom row (top=310): center=286 */}
              <line className="road" x1="10" y1="286" x2="830" y2="286"></line>
              {/* Vertical roads (centered between building gaps) */}
              {/* Left: between B6 right(137) and B12 left(175): center=156 */}
              <line className="road" x1="156" y1="45" x2="156" y2="350"></line>
              {/* Between B7/B12/B13 and B8/B14/B15: center=344 */}
              <line className="road" x1="344" y1="45" x2="344" y2="350"></line>
              {/* Between B8/B14/B15 and B9/B16/B17: center=524 */}
              <line className="road" x1="524" y1="45" x2="524" y2="350"></line>
              {/* Between B9/B16/B17 and B10: center=704 */}
              <line className="road" x1="704" y1="45" x2="704" y2="350"></line>
              {/* Right edge: past B10/B11 */}
              <line className="road" x1="830" y1="45" x2="830" y2="350"></line>
              {/* Parking/Driveway lane between north and south middle rows */}
              {/* Centered between midN bottom(172) and midS top(230): center=201 */}
              <line x1="156" y1="201" x2="704" y2="201" stroke="#C4A77D" strokeWidth="0.8" strokeDasharray="4 3" opacity="0.5"></line>
              <text x="430" y="197" style={{ fontFamily: "var(--font-open-sans), sans-serif" }} fontSize="6" fill="#999" textAnchor="middle">parking / driveway</text>
              {/* Pond (top right, closer to B10) */}
              <rect className="water" x="810" y="10" width="100" height="65" rx="20"></rect>
              <text className="water-label" x="860" y="48">Pond</text>
              {/* Pond (far left, clear of B6) */}
              <rect className="water" x="2" y="200" width="65" height="55" rx="14"></rect>
              <text className="water-label" x="34" y="230">Pond</text>
              {/* Top Row: Buildings 7-10 */}
              <text className="b-label" x="254" y="47">Building 7</text>
              <rect className="b-rect b-corner" x="175" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="182" y="75">1</text>
              <rect className="b-rect b-mid" x="191" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="198" y="75">2</text>
              <rect className="b-rect b-mid" x="207" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="214" y="75">3</text>
              <rect className="b-rect b-mid" x="223" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="230" y="75">4</text>
              <rect className="b-rect b-mid" x="239" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="246" y="75">5</text>
              <rect className="b-rect b-mid" x="255" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="262" y="75">6</text>
              <rect className="b-rect b-mid" x="271" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="278" y="75">7</text>
              <rect className="b-rect b-mid" x="287" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="294" y="75">8</text>
              <rect className="b-rect b-mid" x="303" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="310" y="75">9</text>
              <rect className="b-rect b-corner" x="319" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="326" y="75">10</text>
              <text className="b-label" x="434" y="47">Building 8</text>
              <rect className="b-rect b-corner" x="355" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="362" y="75">1</text>
              <rect className="b-rect b-mid" x="371" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="378" y="75">2</text>
              <rect className="b-rect b-mid" x="387" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="394" y="75">3</text>
              <rect className="b-rect b-mid" x="403" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="410" y="75">4</text>
              <rect className="b-rect b-mid" x="419" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="426" y="75">5</text>
              <rect className="b-rect b-mid" x="435" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="442" y="75">6</text>
              <rect className="b-rect b-mid" x="451" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="458" y="75">7</text>
              <rect className="b-rect b-mid" x="467" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="474" y="75">8</text>
              <rect className="b-rect b-mid" x="483" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="490" y="75">9</text>
              <rect className="b-rect b-corner" x="499" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="506" y="75">10</text>
              <text className="b-label" x="614" y="47">Building 9</text>
              <rect className="b-rect b-corner" x="535" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="542" y="75">1</text>
              <rect className="b-rect b-mid" x="551" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="558" y="75">2</text>
              <rect className="b-rect b-mid" x="567" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="574" y="75">3</text>
              <rect className="b-rect b-mid" x="583" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="590" y="75">4</text>
              <rect className="b-rect b-mid" x="599" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="606" y="75">5</text>
              <rect className="b-rect b-mid" x="615" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="622" y="75">6</text>
              <rect className="b-rect b-mid" x="631" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="638" y="75">7</text>
              <rect className="b-rect b-mid" x="647" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="654" y="75">8</text>
              <rect className="b-rect b-mid" x="663" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="670" y="75">9</text>
              <rect className="b-rect b-corner" x="679" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="686" y="75">10</text>
              <text className="b-label" x="754" y="47">Building 10</text>
              <rect className="b-rect b-corner" x="715" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="722" y="75">1</text>
              <rect className="b-rect b-mid" x="731" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="738" y="75">2</text>
              <rect className="b-rect b-mid" x="747" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="754" y="75">3</text>
              <rect className="b-rect b-mid" x="763" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="770" y="75">4</text>
              <rect className="b-rect b-corner" x="779" y="55" width="14" height="32"></rect>
              <text className="unit-num" x="786" y="75">5</text>
              {/* Middle North: Buildings 12, 14, 16 */}
              <text className="b-label" x="238" y="132">Building 12</text>
              <rect className="b-rect b-corner" x="175" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="182" y="160">1</text>
              <rect className="b-rect b-mid" x="191" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="198" y="160">2</text>
              <rect className="b-rect b-mid" x="207" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="214" y="160">3</text>
              <rect className="b-rect b-mid" x="223" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="230" y="160">4</text>
              <rect className="b-rect b-mid" x="239" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="246" y="160">5</text>
              <rect className="b-rect b-mid" x="255" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="262" y="160">6</text>
              <rect className="b-rect b-mid" x="271" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="278" y="160">7</text>
              <rect className="b-rect b-corner" x="287" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="294" y="160">8</text>
              <text className="b-label" x="434" y="132">Building 14</text>
              <rect className="b-rect b-corner" x="355" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="362" y="160">1</text>
              <rect className="b-rect b-mid" x="371" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="378" y="160">2</text>
              <rect className="b-rect b-mid" x="387" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="394" y="160">3</text>
              <rect className="b-rect b-mid" x="403" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="410" y="160">4</text>
              <rect className="b-rect b-mid" x="419" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="426" y="160">5</text>
              <rect className="b-rect b-mid" x="435" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="442" y="160">6</text>
              <rect className="b-rect b-mid" x="451" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="458" y="160">7</text>
              <rect className="b-rect b-mid" x="467" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="474" y="160">8</text>
              <rect className="b-rect b-mid" x="483" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="490" y="160">9</text>
              <rect className="b-rect b-corner" x="499" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="506" y="160">10</text>
              <text className="b-label" x="614" y="132">Building 16</text>
              <rect className="b-rect b-corner" x="535" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="542" y="160">1</text>
              <rect className="b-rect b-mid" x="551" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="558" y="160">2</text>
              <rect className="b-rect b-mid" x="567" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="574" y="160">3</text>
              <rect className="b-rect b-mid" x="583" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="590" y="160">4</text>
              <rect className="b-rect b-mid" x="599" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="606" y="160">5</text>
              <rect className="b-rect b-mid" x="615" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="622" y="160">6</text>
              <rect className="b-rect b-mid" x="631" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="638" y="160">7</text>
              <rect className="b-rect b-mid" x="647" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="654" y="160">8</text>
              <rect className="b-rect b-mid" x="663" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="670" y="160">9</text>
              <rect className="b-rect b-corner" x="679" y="140" width="14" height="32"></rect>
              <text className="unit-num" x="686" y="160">10</text>
              {/* Middle South: Buildings 13, 15, 17 */}
              <text className="b-label" x="238" y="222">Building 13</text>
              <rect className="b-rect b-corner" x="175" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="182" y="250">1</text>
              <rect className="b-rect b-mid" x="191" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="198" y="250">2</text>
              <rect className="b-rect b-mid" x="207" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="214" y="250">3</text>
              <rect className="b-rect b-mid" x="223" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="230" y="250">4</text>
              <rect className="b-rect b-mid" x="239" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="246" y="250">5</text>
              <rect className="b-rect b-mid" x="255" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="262" y="250">6</text>
              <rect className="b-rect b-mid" x="271" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="278" y="250">7</text>
              <rect className="b-rect b-corner" x="287" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="294" y="250">8</text>
              <text className="b-label" x="434" y="222">Building 15</text>
              <rect className="b-rect b-corner" x="355" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="362" y="250">1</text>
              <rect className="b-rect b-mid" x="371" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="378" y="250">2</text>
              <rect className="b-rect b-mid" x="387" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="394" y="250">3</text>
              <rect className="b-rect b-mid" x="403" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="410" y="250">4</text>
              <rect className="b-rect b-mid" x="419" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="426" y="250">5</text>
              <rect className="b-rect b-mid" x="435" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="442" y="250">6</text>
              <rect className="b-rect b-mid" x="451" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="458" y="250">7</text>
              <rect className="b-rect b-mid" x="467" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="474" y="250">8</text>
              <rect className="b-rect b-mid" x="483" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="490" y="250">9</text>
              <rect className="b-rect b-corner" x="499" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="506" y="250">10</text>
              <text className="b-label" x="614" y="222">Building 17</text>
              <rect className="b-rect b-corner" x="535" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="542" y="250">1</text>
              <rect className="b-rect b-mid" x="551" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="558" y="250">2</text>
              <rect className="b-rect b-mid" x="567" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="574" y="250">3</text>
              <rect className="b-rect b-mid" x="583" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="590" y="250">4</text>
              <rect className="b-rect b-mid" x="599" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="606" y="250">5</text>
              <rect className="b-rect b-mid" x="615" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="622" y="250">6</text>
              <rect className="b-rect b-mid" x="631" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="638" y="250">7</text>
              <rect className="b-rect b-mid" x="647" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="654" y="250">8</text>
              <rect className="b-rect b-mid" x="663" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="670" y="250">9</text>
              <rect className="b-rect b-corner" x="679" y="230" width="14" height="32"></rect>
              <text className="unit-num" x="686" y="250">10</text>
              {/* Left Side: Building 6 */}
              <text className="b-label" x="95" y="204" transform="rotate(-90 95 204)">Building 6</text>
              <rect className="b-rect b-corner" x="105" y="145" width="32" height="13"></rect>
              <text className="unit-num" x="121" y="155">1</text>
              <rect className="b-rect b-mid" x="105" y="160" width="32" height="13"></rect>
              <text className="unit-num" x="121" y="170">2</text>
              <rect className="b-rect b-mid" x="105" y="175" width="32" height="13"></rect>
              <text className="unit-num" x="121" y="185">3</text>
              <rect className="b-rect b-mid" x="105" y="190" width="32" height="13"></rect>
              <text className="unit-num" x="121" y="200">4</text>
              <rect className="b-rect b-mid" x="105" y="205" width="32" height="13"></rect>
              <text className="unit-num" x="121" y="215">5</text>
              <rect className="b-rect b-mid" x="105" y="220" width="32" height="13"></rect>
              <text className="unit-num" x="121" y="230">6</text>
              <rect className="b-rect b-mid" x="105" y="235" width="32" height="13"></rect>
              <text className="unit-num" x="121" y="245">7</text>
              <rect className="b-rect b-corner" x="105" y="250" width="32" height="13"></rect>
              <text className="unit-num" x="121" y="260">8</text>
              {/* Right Side: Building 11 */}
              <text className="b-label" x="796" y="198" transform="rotate(90 796 198)">Building 11</text>
              <rect className="b-rect b-corner" x="754" y="124" width="32" height="13"></rect>
              <text className="unit-num" x="770" y="134">1</text>
              <rect className="b-rect b-mid" x="754" y="139" width="32" height="13"></rect>
              <text className="unit-num" x="770" y="149">2</text>
              <rect className="b-rect b-mid" x="754" y="154" width="32" height="13"></rect>
              <text className="unit-num" x="770" y="164">3</text>
              <rect className="b-rect b-mid" x="754" y="169" width="32" height="13"></rect>
              <text className="unit-num" x="770" y="179">4</text>
              <rect className="b-rect b-mid" x="754" y="184" width="32" height="13"></rect>
              <text className="unit-num" x="770" y="194">5</text>
              <rect className="b-rect b-mid" x="754" y="199" width="32" height="13"></rect>
              <text className="unit-num" x="770" y="209">6</text>
              <rect className="b-rect b-mid" x="754" y="214" width="32" height="13"></rect>
              <text className="unit-num" x="770" y="224">7</text>
              <rect className="b-rect b-mid" x="754" y="229" width="32" height="13"></rect>
              <text className="unit-num" x="770" y="239">8</text>
              <rect className="b-rect b-mid" x="754" y="244" width="32" height="13"></rect>
              <text className="unit-num" x="770" y="254">9</text>
              <rect className="b-rect b-corner" x="754" y="259" width="32" height="13"></rect>
              <text className="unit-num" x="770" y="269">10</text>
              {/* Bottom Row: Buildings 5-1 */}
              <text className="b-label" x="89" y="302">Building 5</text>
              <rect className="b-rect b-corner" x="10" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="17" y="330">10</text>
              <rect className="b-rect b-mid" x="26" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="33" y="330">9</text>
              <rect className="b-rect b-mid" x="42" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="49" y="330">8</text>
              <rect className="b-rect b-mid" x="58" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="65" y="330">7</text>
              <rect className="b-rect b-mid" x="74" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="81" y="330">6</text>
              <rect className="b-rect b-mid" x="90" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="97" y="330">5</text>
              <rect className="b-rect b-mid" x="106" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="113" y="330">4</text>
              <rect className="b-rect b-mid" x="122" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="129" y="330">3</text>
              <rect className="b-rect b-mid" x="138" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="145" y="330">2</text>
              <rect className="b-rect b-corner" x="154" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="161" y="330">1</text>
              <text className="b-label" x="267" y="302">Building 4</text>
              <rect className="b-rect b-corner" x="188" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="195" y="330">10</text>
              <rect className="b-rect b-mid" x="204" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="211" y="330">9</text>
              <rect className="b-rect b-mid" x="220" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="227" y="330">8</text>
              <rect className="b-rect b-mid" x="236" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="243" y="330">7</text>
              <rect className="b-rect b-mid" x="252" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="259" y="330">6</text>
              <rect className="b-rect b-mid" x="268" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="275" y="330">5</text>
              <rect className="b-rect b-mid" x="284" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="291" y="330">4</text>
              <rect className="b-rect b-mid" x="300" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="307" y="330">3</text>
              <rect className="b-rect b-mid" x="316" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="323" y="330">2</text>
              <rect className="b-rect b-corner" x="332" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="339" y="330">1</text>
              <text className="b-label" x="455" y="302">Building 3</text>
              <rect className="b-rect b-corner" x="376" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="383" y="330">10</text>
              <rect className="b-rect b-mid" x="392" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="399" y="330">9</text>
              <rect className="b-rect b-mid" x="408" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="415" y="330">8</text>
              <rect className="b-rect b-mid" x="424" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="431" y="330">7</text>
              <rect className="b-rect b-mid" x="440" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="447" y="330">6</text>
              <rect className="b-rect b-mid" x="456" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="463" y="330">5</text>
              <rect className="b-rect b-mid" x="472" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="479" y="330">4</text>
              <rect className="b-rect b-mid" x="488" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="495" y="330">3</text>
              <rect className="b-rect b-mid" x="504" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="511" y="330">2</text>
              <rect className="b-rect b-corner" x="520" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="527" y="330">1</text>
              <text className="b-label" x="643" y="302">Building 2</text>
              <rect className="b-rect b-corner" x="564" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="571" y="330">10</text>
              <rect className="b-rect b-mid" x="580" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="587" y="330">9</text>
              <rect className="b-rect b-mid" x="596" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="603" y="330">8</text>
              <rect className="b-rect b-mid" x="612" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="619" y="330">7</text>
              <rect className="b-rect b-mid" x="628" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="635" y="330">6</text>
              <rect className="b-rect b-mid" x="644" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="651" y="330">5</text>
              <rect className="b-rect b-mid" x="660" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="667" y="330">4</text>
              <rect className="b-rect b-mid" x="676" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="683" y="330">3</text>
              <rect className="b-rect b-mid" x="692" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="699" y="330">2</text>
              <rect className="b-rect b-corner" x="708" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="715" y="330">1</text>
              <text className="b-label" x="781" y="302">Building 1</text>
              <rect className="b-rect b-corner" x="742" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="749" y="330">5</text>
              <rect className="b-rect b-mid" x="758" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="765" y="330">4</text>
              <rect className="b-rect b-mid" x="774" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="781" y="330">3</text>
              <rect className="b-rect b-mid" x="790" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="797" y="330">2</text>
              <rect className="b-rect b-corner" x="806" y="310" width="14" height="32"></rect>
              <text className="unit-num" x="813" y="330">1</text>
            </svg>
          </div>
        </div>
        <p className="cl-map-title reveal">WALKER'S LANDING TOWNHOMES</p>
        <div className="cl-legend reveal">
          <div className="cl-legend-item">
            <span className="cl-legend-swatch" style={{ background: "#C4A77D" }}></span>
            {' '}Corner Unit ($245K)
          </div>
          <div className="cl-legend-item">
            <span className="cl-legend-swatch" style={{ background: "#ffffff" }}></span>
            {' '}Middle Unit ($240K)
          </div>
          <div className="cl-legend-item">
            <span className="cl-legend-swatch" style={{ background: "#b8dce6" }}></span>
            {' '}Water Feature
          </div>
        </div>
        <p className="cl-disclaimer">This is a concept plan for illustrative purposes only. Final site plan may vary.</p>
      </div>
    </section>
  );
}
