// export type FilterCondition =
//   | { type: "eq"; column: string; value: any }
//   | { type: "not"; column: string; value: any }
//   | { type: "gt"; column: string; value: number }
//   | { type: "lt"; column: string; value: number }
//   | { type: "between"; column: string; from: string; to: string };

// export class FilterManager {
//   conditions: FilterCondition[] = [];

//   add(condition: FilterCondition) {
//     this.conditions.push(condition);
//   }

//   clear() {
//     this.conditions = [];
//   }

//   apply(rows: any[]) {
//     if (this.conditions.length === 0) return rows;
    
//     return rows.filter(row => {
//       for (const c of this.conditions) {
//         switch (c.type) {
//           case "eq":
//             if (`${row[c.column]}` !== `${c.value}`) return false;
//             break;
            
//           case "not":
//             if (`${row[c.column]}` === `${c.value}`) return false;
//             break;
            
//           case "gt":
//             if (Number(row[c.column]) <= c.value) return false;
//             break;
            
//           case "lt":
//             if (Number(row[c.column]) >= c.value) return false;
//             break;
            
//           case "between":
//             const v = row[c.column];
//             if (v < c.from || v > c.to) return false;
//             break;
//         }
//       }
//       return true;
//     });
//   }
// }

export type FilterCondition =
  | { type: "eq"; column: string; value: any }
  | { type: "not"; column: string; value: any }
  | { type: "gt"; column: string; value: number }
  | { type: "lt"; column: string; value: number }
  | { type: "between"; column: string; from: string; to: string };

export class FilterManager {
  conditions: FilterCondition[] = [];

  add(condition: FilterCondition) {
    this.conditions.push(condition);
  }

  clear() {
    this.conditions = [];
  }

  apply(rows: any[]) {
    if (this.conditions.length === 0) return rows;
    
    // Agrupar condiciones por columna y tipo
    const groupedConditions = this.groupConditionsByColumnAndType();
    
    return rows.filter(row => {
      // Verificar cada grupo de condiciones
      for (const [column, conditions] of Object.entries(groupedConditions)) {
        let columnMatch = false;
        
        // Para condiciones "eq" de la misma columna, aplicamos OR
        if (conditions.eq && conditions.eq.length > 0) {
          const eqMatch = conditions.eq.some(condition => 
            `${row[column]}` === `${condition.value}`
          );
          if (eqMatch) columnMatch = true;
        }
        
        // Para condiciones "not" de la misma columna, aplicamos AND (todos deben cumplirse)
        if (conditions.not && conditions.not.length > 0) {
          const notMatch = conditions.not.every(condition => 
            `${row[column]}` !== `${condition.value}`
          );
          if (!notMatch) return false; // Si falla alguna condición NOT, rechazar la fila
          columnMatch = true;
        }
        
        // Para otros tipos de condiciones (gt, lt, between)
        if (conditions.other && conditions.other.length > 0) {
          const otherMatch = conditions.other.every(condition => {
            switch (condition.type) {
              case "gt":
                return Number(row[column]) > condition.value;
              case "lt":
                return Number(row[column]) < condition.value;
              case "between":
                const v = row[column];
                return v >= condition.from && v <= condition.to;
              default:
                return true;
            }
          });
          if (!otherMatch) return false;
          columnMatch = true;
        }
        
        // Si hay condiciones para esta columna y ninguna se cumplió, rechazar la fila
        if (Object.keys(conditions).length > 0 && !columnMatch) {
          return false;
        }
      }
      
      return true;
    });
  }

  private groupConditionsByColumnAndType() {
    const grouped: {
      [column: string]: {
        eq?: FilterCondition[],
        not?: FilterCondition[],
        other?: FilterCondition[]
      }
    } = {};

    for (const condition of this.conditions) {
      if (!grouped[condition.column]) {
        grouped[condition.column] = {};
      }

      if (condition.type === "eq") {
        if (!grouped[condition.column].eq) {
          grouped[condition.column].eq = [];
        }
        grouped[condition.column].eq!.push(condition);
      } else if (condition.type === "not") {
        if (!grouped[condition.column].not) {
          grouped[condition.column].not = [];
        }
        grouped[condition.column].not!.push(condition);
      } else {
        if (!grouped[condition.column].other) {
          grouped[condition.column].other = [];
        }
        grouped[condition.column].other!.push(condition);
      }
    }

    return grouped;
  }
}