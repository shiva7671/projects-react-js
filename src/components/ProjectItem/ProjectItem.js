import "./ProjectItem.css"

const ProjectItem=(props)=>{
    const {projectDetails}=props;
    const {projectId,imageUrl,title,description}=projectDetails

    return(
        <div>
            <div className="project-item-container">
                <img className="project-image" src={imageUrl} alt={`project-item ${projectId}`}/>
                <div className="project-item-details-container">
                    <h1 className="project-item-title">{title}</h1>
                    <p className="project-item-description">{description}</p>
                </div>
            </div>
        </div>
    )

}

export default ProjectItem