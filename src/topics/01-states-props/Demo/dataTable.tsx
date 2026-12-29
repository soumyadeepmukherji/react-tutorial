import type { Data } from "./StateTopic";
interface TableData {
    data: Data[]
}
export default function TableData({data}: TableData){
    return(
        <>
        <table>
            <thead>
                <tr>
                    <th>S.No</th>
                    <th>User Name</th>
                    <th>Age</th>
                    <th>Depertment</th>
                </tr>
            </thead>
            <tbody>
                {
                    data.map((item: any, index: any) => (
                        <tr key={index}>
                            <td>{index}</td>
                            <td>{item.username}</td>
                            <td>{item.age}</td>
                            <td>{item.depertment}</td>
                        </tr>
                    ))
                }

            </tbody>
        </table>
        </>
    )
}