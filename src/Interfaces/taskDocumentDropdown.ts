import departmentModel from "./BaseModel/departmentModel";
import { employeeUserBaseModel } from "./BaseModel/employeeUserBaseModel";
import officeBaseModel from "./BaseModel/officeBaseModel";
import { registrySectionModel } from "./BaseModel/registrySectionModel";
import EmployeeUserModel from "./EmployeeUserModel";

export default interface taskDocumentDropdown {
    departments:departmentModel[],
    registrySections:registrySectionModel[],
    offices:officeBaseModel[],
    employees:employeeUserBaseModel[],
}