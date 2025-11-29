// impo
export const ExperiencesProp = (props) => {

    const { company, duration, designation, Based_On, Responsiblities, location } = props.data

    return (


        <div className="col-md-12 col-12">
            <div className="card mt-4">
                <div className="card-header bg-success d-flex justify-content-between">
                    <div className="">
                        <h4 className="text-dark text-white">{company}</h4>
                    </div>
                    <div className="">
                        <span>
                            <h5 className=""> <small className="text-white ps-5">{duration}</small> </h5>
                        </span>
                    </div>
                </div>

                <div className="card-body bg-secondary text-dark">
                    <div className="row">
                        <div className="col-md-11">
                            <span>
                                <h4 className="px-5"> Organization's Name : <small className="text-white ps-5">{company}</small> </h4>
                            </span>
                        </div>

                        <div className="col-md-11">
                            <span>
                                <h4 className="px-5"> Place : <small className="text-white ps-5">{location}</small> </h4>
                            </span>
                        </div>

                        <div className="col-md-11">
                            <span>
                                <h4 className="px-5"> Designation : <small className="text-white ps-5">{designation}</small> </h4>
                            </span>
                        </div>

                        <div className="col-md-11">
                            <span>
                                <h4 className="px-5"> Based On : <small className="text-white ps-5">{Based_On}</small> </h4>
                            </span>
                        </div>

                        <div className="col-md-11">
                            <span>
                                <h4 className="px-5"> Responsiblities : <small className="text-white ps-5">{Responsiblities}</small> </h4>
                            </span>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}
