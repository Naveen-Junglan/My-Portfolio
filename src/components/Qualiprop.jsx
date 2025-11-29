export const QualiProp = (props) => {

    const { standard, year, school, board } = props.data
    
    return (
        <>
            <tr>
                <td className="text-center">{ standard }</td>
                <td className="text-center">{ year }</td>
                <td className="text-center">{ school }</td>
                <td className="text-center">{ board }</td>
            </tr>
        </>
    )
}
