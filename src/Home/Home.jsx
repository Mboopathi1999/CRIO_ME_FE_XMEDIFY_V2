import React from 'react';
import NavBar from '../components/NavBar/NavBar';
import SearchBar from '../components/SearchBar/SearchBar';
import HeroSlider from '../components/HeroSlider/HeroSlider';
import IconLayout from '../components/IconLayout/HeroServices';
import Offers from '../components/Sections/Offers/Offers';
import DownloadApp from '../components/Sections/DownloadApp/DownloadApp';
import Footer from '../components/Footer/Footer';

const Home = () => {
  return (
    <div className="home">
      <NavBar />
      <HeroSlider />
      <SearchBar />
      <IconLayout />
      <Offers />
      <DownloadApp />
      <Footer />
    </div>
  );
};

export default Home;
