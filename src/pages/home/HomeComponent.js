import React, { Component } from "react";
import Header from "../../components/header/Header";
import Greeting from "../../containers/greeting/Greeting";
import Skills from "../../containers/skills/Skills";
import FAQ from "../../components/faq/FAQ";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";
import ProfilePhoto from "../../components/profilePhoto/ProfilePhoto";

class Home extends Component {
  render() {
    return (
      <div>
        <Header theme={this.props.theme} />
        <Greeting theme={this.props.theme} />
        <ProfilePhoto />
        <Skills theme={this.props.theme} />
        <FAQ theme={this.props.theme} />
        <Footer theme={this.props.theme} />
        <TopButton theme={this.props.theme} />
      </div>
    );
  }
}

export default Home;
