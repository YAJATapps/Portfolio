import Header from './Header';
import ProjectBox from './ProjectBox';
import ProjectsContainer from './ProjectsContainer';
import SectionTitle from './SectionTitle';
import SectionBox from './SectionBox';
import AboutBox from './AboutBox';
import Footer from './Footer';

import postifySite from './../img/postify-site.png';
import messengerSite from './../img/messenger-site.png';
import weatherSite from './../img/weather-site.png';
import pearBanner from './../img/pear-banner.png';
import unoBanner from './../img/uno-banner.jpg';
import picscanBanner from './../img/picscan-banner.png';
import weatherBanner from './../img/weather-banner.png';
import reminderBanner from './../img/reminder-banner.png';
import newsBanner from './../img/news-banner.png';
import ticTacToeBanner from './../img/tictactoe-banner.png';
import EducationBox from './EducationBox';
import SkillsBox from './SkillsBox';
import ColorBox from './ColorBox';

// A function to return main screen of the app
function App() {
  const postifyHosted = import.meta.env.VITE_POSTIFY_HOSTED === 'true';
  const messengerHosted = import.meta.env.VITE_MESSENGER_HOSTED === 'true';
  return (
    <>
      <Header />

      <SectionTitle sectionName='About me' id='AboutScroll' />
      <SectionBox>
        <AboutBox />
      </SectionBox>

      <ColorBox boxColor='var(--color-bg-alt)'>
        <SectionTitle sectionName='Education' id='EducationScroll' />
        <SectionBox>
          <EducationBox />
        </SectionBox>
      </ColorBox>

      <SectionTitle sectionName='Projects' id='ProjectsScroll' />
      <ProjectsContainer>
        <ProjectBox projectName='Pear Launcher' projectDescription='Android Launcher App.' projectBanner={pearBanner} bannerAlt='Pear Launcher banner logo' buttons={{ website: 'https://pearlauncher.com/about.html', playstore: 'https://play.google.com/store/apps/details?id=com.pearlauncher.pearlauncher' }} />
        <ProjectBox
          projectName='Android Bring-Up Lab'
          projectDescription='Open source Android platform work for Arduino Uno Q and Orange Pi Zero 2W / 3, including device trees, kernels, vendor configuration, drivers, and reproducible build manifests.'
          projectBanner={unoBanner}
          bannerAlt='Arduino Uno Q banner'
          bannerClassName='portrait-banner'
          buttons={{ github: 'https://github.com/YAJATapps/android_device_arduino_imola' }} />
      </ProjectsContainer>

      <SectionTitle sectionName='Old projects' />
      <ProjectsContainer>
        <ProjectBox
          projectName='PicScan'
          projectDescription='Document Scanner App.'
          projectBanner={picscanBanner}
          bannerAlt='PicScan banner logo'
          buttons={{
            website: 'https://github.com/YAJATapps/Portfolio/blob/main/assets/Postify/README.md',  }
          } />
        <ProjectBox
          projectName='Postify'
          projectDescription='A basic social media website written with PHP. University Project for Advanced Web Development course.'
          projectBanner={postifySite}
          customHosted={true}
          hosted={postifyHosted}
          bannerAlt='Postify banner logo'
          buttons={{
            website: 'https://postify.yajatkumar.com',
            github: 'https://github.com/YAJATapps/Postify',
            images: ['https://github.com/YAJATapps/Postify/raw/main/screenshots/1.png',
              'https://github.com/YAJATapps/Postify/raw/main/screenshots/2.png',
              'https://github.com/YAJATapps/Postify/raw/main/screenshots/3.png',
              'https://github.com/YAJATapps/Postify/raw/main/screenshots/4.png',
              'https://github.com/YAJATapps/Postify/raw/main/screenshots/5.png']
          }} />
      </ProjectsContainer>

      <ProjectsContainer>
        <ProjectBox
          projectName='Messenger'
          projectDescription='A test messenger.'
          projectBanner={messengerSite}
          customHosted={true}
          hosted={messengerHosted}
          bannerAlt='Messenger banner logo'
          buttons={{
            website: 'https://messenger.yajatkumar.com',
            github: 'https://github.com/YAJATapps/Messenger',
            images: ['https://github.com/YAJATapps/Messenger/raw/main/screenshots/1.png',
              'https://github.com/YAJATapps/Messenger/raw/main/screenshots/2.png',
              'https://github.com/YAJATapps/Messenger/raw/main/screenshots/3.png',
              'https://github.com/YAJATapps/Messenger/raw/main/screenshots/4.png',
              'https://github.com/YAJATapps/Messenger/raw/main/screenshots/5.png']
          }} />
        <ProjectBox projectName='Weather Site' projectDescription='A react app that uses open weather map API.' projectBanner={weatherSite} bannerAlt='Weather site banner logo' buttons={{ website: 'https://weathersite.yajatkumar.com', github: 'https://github.com/YAJATapps/WeatherSite' }} />
      </ProjectsContainer>

      <ProjectsContainer>
        <ProjectBox projectName='Weather App' projectDescription='University Project for Mobile App Development course.' projectBanner={weatherBanner} bannerAlt='Weather App banner logo' buttons={{ github: 'https://github.com/YAJATapps/WeatherApp' }} />
        <ProjectBox projectName='Reminder App' projectDescription='University Project for Human computer interaction course.' projectBanner={reminderBanner} bannerAlt='Reminder App banner logo' buttons={{ github: 'https://github.com/YAJATapps/ReminderApp' }} />
      </ProjectsContainer>

      <ProjectsContainer>
        <ProjectBox 
          projectName='News App'
          projectDescription='Android app written in Kotlin which uses REST APIs to get data from news API.'
          projectBanner={newsBanner}
          bannerAlt='News App banner logo'
          buttons={{
            github: 'https://github.com/YAJATapps/NewsApp'
          }} />
        <ProjectBox
          projectName='TicTacToe'
          projectDescription='Made a Tic-tac-toe game, cross platform with swift that works on iOS and macOS.'
          projectBanner={ticTacToeBanner}
          bannerAlt='TicTacToe banner logo'
          buttons={{
            github: 'https://github.com/YAJATapps/TicTacToe',
            images: ['https://github.com/YAJATapps/TicTacToe/raw/main/screenshots/1.png',
              'https://github.com/YAJATapps/TicTacToe/raw/main/screenshots/2.png',
              'https://github.com/YAJATapps/TicTacToe/raw/main/screenshots/3.png']
          }} />
      </ProjectsContainer>

      <ColorBox boxColor='var(--color-bg-alt)'>
        <SectionTitle sectionName='Skills' id='SkillsScroll' />
        <SectionBox>
          <SkillsBox />
        </SectionBox>
      </ColorBox>

      <Footer />
    </>
  );
}

export default App;
