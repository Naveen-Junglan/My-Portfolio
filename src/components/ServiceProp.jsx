export const ServiceProp = (props) => {
    const {name, def} = props.data
    return (
        <div className="col-md-6 col-12">
            <div className="card mt-4">
                <div className="card-header bg-success">
                    <h4 className="text-center text-white">{name}</h4>
                </div>

                <div className="card-body bg-secondary text-light">
                    <div className="row">
                        <div className="col-md-11 p-2"><p>{def}</p></div>
                    </div>
                </div>
            </div>
        </div>
    )
}
