import type { JSX } from "react";
import type { TableProps } from "../../../types/utilities";
import styles from "./Table.module.css"



const Table = <T,>({ columns, data, renderRow }: TableProps<T>): JSX.Element => (
  <div className={styles.tableWrapper}>
    <table className={styles.reusableTable}>
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col}>{col}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.length > 0 ? (
          data.map(renderRow)
        ) : (
          <tr>
            <td colSpan={columns.length} style={{ textAlign: "center" }}>
              No hay datos para mostrar
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

export default Table;
