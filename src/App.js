import Header from "./components/Header/Header.js"
import ProjectItem from "./components/ProjectItem/ProjectItem.js"
import TabItem from "./components/TabItem/TabItem.js"
import './App.css';
import {Component} from "react"


const tabsList=[
    {
      tabId:"STATIC",
      TabItemName:"Static"
    },
    {
      tabId:"RESPONSIVE",
      TabItemName:"Responsive"
    },
    {
      tabId:"DYNAMIC",
      TabItemName:"Dynamic"
    }
  ]

const projectsList=[
  {
    projectId:0,
    category:"STATIC",
    imageUrl:"https://assets.ccbp.in/frontend/react-js/projects-s3-img.png",
    title:"Music Page",
    description:"The music page enables the users to browse through the images of all-time favorite music albums."
  },
  {
    projectId:1,
    category:"STATIC",
    imageUrl:"https://assets.ccbp.in/frontend/react-js/projects-s4-img.png",
    title:"Torism Website",
    description:"https://assets.ccbp.in/frontend/react-js/projects-s4-img.png"
  },
  {
    projectId:2,
    category:"STATIC",
    imageUrl:"https://assets.ccbp.in/frontend/react-js/projects-s4-img.png",
    title:"Advanced Technologies",
    description:"A website that gives you a basic understanding of Advanced Technologies."
  },
  {
    projectId:4,
    category:"RESPONSIVE",
    imageUrl:"https://assets.ccbp.in/frontend/react-js/projects-r4-img.png",
    title:"VR Website",
    description:"A website that gives you a basic understanding of Advanced Technologies."
  },
  {
    projectId:5,
    category:"RESPONSIVE",
    imageUrl:"https://assets.ccbp.in/frontend/react-js/projects-r2-img.png",
    title:"Food Munch",
    description:"https://assets.ccbp.in/frontend/react-js/projects-r2-img.png"
  },
  {
    projectId:6,
    category:"RESPONSIVE",
    imageUrl:"https://assets.ccbp.in/frontend/react-js/projects-r3-img.png",
    title:"PortFolio",
    description:"A portfolio is the best alternative for a resume to showcase your skills to the digital world."
  },
  {
    projectId:8,
    category:"DYNAMIC",
    imageUrl:"https://assets.ccbp.in/frontend/react-js/projects-d3-img.png",
    title:"Speed Typing Test",
    description:"Speed Typing Test Application is capable of calculating the time to type the randomly generated quote."
  },
  {
    projectId:9,
    category:"DYNAMIC",
    imageUrl:"https://assets.ccbp.in/frontend/react-js/projects-d1-img.png",
    title:"Random Joke Page",
    description:"Random Joke Page is an API-based dynamic Web Application that generates a new joke."
  },
  {
    projectId:10,
    category:"DYNAMIC",
    imageUrl:"https://assets.ccbp.in/frontend/react-js/projects-d2-img.png",
    title:"Sizing An Image",
    description:"This is a dynamic web application capable of adjusting the size of an element using DOM manipulations."
  }
]
class App extends Component{
  state={activeTabId:tabsList[0].tabId}

  updateActiveTabId=(tabId)=>{
    this.setState({activeTabId:tabId})
  }

  getfilteredprojects=()=>{
    const {activeTabId}=this.state
    const filteredprojects=projectsList.filter(
      eachprojectdetails=>eachprojectdetails.category===activeTabId
    )
    return filteredprojects
  }
  render(){
    const {activeTabId}=this.state
    const filteredprojects= this.getfilteredprojects()
    return(
      <div className="app-container">
        <Header/>
        <h1 className="title">Projects</h1>
        <p className="description">Your skills and achievements showcase your strengths and abilities.
          Speak about any new skills or software you learnt to perform the
          project responsibilities.</p>
        <ul className="tabs-container">
          {tabsList.map(tabDetails=>(
            <TabItem key={tabDetails.tabId} tabDetails={tabDetails} updateActiveTabId={this.updateActiveTabId} isActive={activeTabId===tabDetails.tabId}/>
          ))}
        </ul>

        <ul className="project-list-container">
          {filteredprojects.map(projectDetails=>(
            <ProjectItem key={projectDetails.projectId}
            projectDetails={projectDetails}/>
          ))}

        </ul>
      </div>
    )
  }
}

export default App;
