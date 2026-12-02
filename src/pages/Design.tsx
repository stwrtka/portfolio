import StrawberryCake from '../assets/graphic-design/strawberry-cake.jpg'
import MangoCake from '../assets/graphic-design/mango-cake.jpg'
import MelonSoda from '../assets/graphic-design/melon-soda.jpg'
import BxBEnemyHitOne from '../assets/game-art/Enemy Hit 1.gif'
import BxBEnemyHitTwo from '../assets/game-art/Enemy Hit 2.gif'
import BxBParry from '../assets/game-art/Parry.gif'
import BxBPlayerHit from '../assets/game-art/Player Hit.gif'
import UGGTitleScreen from '../assets/game-art/Title Screen Background.jpg'
import UGGcreen from '../assets/game-art/Untitled Ghost Game.jpg'
import CPTLayout from '../assets/graphic-design/cpt-layout.jpg'
import GreetingCard from '../assets/graphic-design/greeting-card-layout.jpg'

import '../index.css'

function Design () {
   return (
    <div className="cursor-custom flex flex-col text-white no-scrollbar min-h-screen font-body p-5">
        <title>design.</title>
        <h2 className="text-2xl text-green tracking-wide pb-5 font-bold"> design.</h2>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <div className='grid grid-cols-3 gap-5 place-items-center'>
            <img src= {StrawberryCake}/>
            <img src= {MangoCake}/>
            <img src= {MelonSoda}/>
            <img src= {CPTLayout}/>
            <img src= {GreetingCard}/>
            <img src= {UGGTitleScreen}/>
            <img src= {UGGcreen}/>
            <img src= {BxBParry}/>
            <img src= {BxBPlayerHit}/>
            <img src= {BxBEnemyHitOne}/>
            <img src= {BxBEnemyHitTwo}/>
        </div>

        <a href='/' className='cursor-custom-pointer font-bold text-pink pt-5'>home</a>
         <footer className='flex justify-between pt-2 static'>
        <div className='flex gap-5'>
          <a href='https://www.linkedin.com/in/khadijastewart/'className='cursor-custom-pointer cursor-custom-pointer text-xs text-white underline'>Linkedin</a>
          <a href='https://github.com/stwrtka'className='cursor-custom-pointer text-xs text-white underline'>GitHub</a>
        </div>
        <p className='text-xs text-white'>©2026 Khadija Stewart. All Rights Reserved.</p>
        </footer>
    </div>
   )
}

export default Design;
