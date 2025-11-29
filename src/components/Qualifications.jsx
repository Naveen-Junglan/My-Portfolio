import qualification from "../api/school.json"
import { QualiProp } from "./Qualiprop"
export const Qualifications = () => {
    return (
        <div id="Qualification" className="container">
            <h1 className="text-center fw-bold bg-primary text-white rounded-3 mb-4">Education Qualifications</h1>
                <div className="table-responsive">
                    <table className="table table-bordered table-striped table-primary table-hover">
                        <thead>
                            <tr className="text-center">
                                <th>Class</th>
                                <th>Year</th>
                                <th>School/Collage</th>
                                <th>Board/University</th>
                            </tr>
                        </thead>
                        <tbody>
                            {qualification.map((curEle) => {
                                return (
                                    <QualiProp Key={curEle.id} data={curEle} />
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
    )
}
