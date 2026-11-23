
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import baseUrlString from "./baseUrlString";
import { RootState } from "../Storage/Redux/store";
const taskDocumentApi = createApi({
  reducerPath: "taskDocumentApi",
  baseQuery: fetchBaseQuery({

  baseUrl : baseUrlString.test,
   prepareHeaders: (headers, { getState }) => {
          const token = (getState() as RootState).authTokenStore.token;
            if (token) {
                headers.set('Authorization', `Bearer ${token}`);
            }
            return headers;
        }, 
  }),

  tagTypes:["taskDocuments"],
  endpoints: (builder) => ({

    createTaskDocument: builder.mutation({
    query: ({deptId, formData}:{deptId:number,formData:FormData }) => ({
        url: `taskdocument/create/formdata/${deptId}`,
        method: "POST",
        body: formData,
    }),
        invalidatesTags:['taskDocuments'],
    }),

    createTaskDocumentStatus: builder.mutation({
        query: ({
          deptId,
          taskDocumentStatusData,
        }: {
          deptId: number;
          taskDocumentStatusData: FormData;
        }) => ({
          url: `taskdocumentstatus/create/${deptId}`,
          method: "POST",
          body: taskDocumentStatusData,
        }),
        invalidatesTags: ["taskDocuments"],
    }),

     createConsolidatorForApproval: builder.mutation({
        query: (approvalData) => ({
          url: `TaskDocumentConsolidator/create/approved`,
          method: "POST",
          body: approvalData,
        }),
        invalidatesTags: ["taskDocuments"],
    }),
    
    updateTaskDocumentStatus: builder.mutation({
    query: ({deptId, taskDocumentStatusData}:{deptId:number,taskDocumentStatusData:any }) => ({
        url: `taskdocumentstatus/update/status/${deptId}`,
        method: "POST",
        body: taskDocumentStatusData,
    }),
        invalidatesTags:['taskDocuments'],
    }),
    

    updateTaskDocumentStatusAssingedDept: builder.mutation({
    query: (taskDocumentStatusData) => ({
        url: "taskDocumentAssignedDepartment/assign/departments",
        method: "POST",
        body: taskDocumentStatusData,
    }),
        invalidatesTags:['taskDocuments'],
    }),

    deleteTaskDocument: builder.mutation({
    query: (id:number) => ({
        url: `taskDocument/delete/${id}`,
        method: "DELETE",
       
    }),
        invalidatesTags:['taskDocuments'],
    }),

     updateTaskDocumentConsolidator: builder.mutation({
       query: ({
          id,
          taskDocumentConsolidatorFileDto,
        }: {
          id: number;
          taskDocumentConsolidatorFileDto: FormData;
        }) => ({
          url: `taskDocumentConsolidator/update/formdata/${id}`,
          method: "PUT",
          body: taskDocumentConsolidatorFileDto,
        }),
        invalidatesTags: ["taskDocuments"],
    }),

    getAllTaskDocumentsWithAssignedDepartmentCreatedBy:builder.query({
            query: (id:number)=> ({
                url:'taskdocument/documents/list',
                  params: {
                  id:id
              },
            }),
            providesTags:["taskDocuments"]
    }),

     getAllTaskDocumentsWithAssignedDepartmentById:builder.query({
            query: ({id,pageNumber, dStatus, pageSize,searchString,fromDate,toDate})=> ({
                url:'TaskDocumentStatus/assigned/list',
                params : {
                ...(id && {id}),
                ...(dStatus && { dStatus }),
                ...(pageNumber && { pageNumber }),
                ...(pageSize && { pageSize }),
                 ...(searchString && { searchString }),
                ...(fromDate && { fromDate }),
                ...(toDate && { toDate })
              }
            }),
            providesTags:["taskDocuments"]
    }),
     getAllApprovedTaskDocumentsWithAssignedDepartmentById:builder.query({
            query: ({id,roleId,pageNumber, pageSize,searchString,fromDate,toDate})=> ({
                url:'TaskDocumentStatus/approved/list',
                params : {
                ...(id && {id}),
                ...(roleId && { roleId }),
                ...(pageNumber && { pageNumber }),
                ...(pageSize && { pageSize }),
                 ...(searchString && { searchString }),
                ...(fromDate && { fromDate }),
                ...(toDate && { toDate })
              }
            }),
            providesTags:["taskDocuments"]
    }),
     getAllApprovedTaskDocuments:builder.query({
            query: ({employeeId,departmentId,roleId,pStatusId,pageNumber, pageSize,searchString,fromDate,toDate})=> ({
                url:'TaskDocument/approved/list',
                params : {
                ...(employeeId && {employeeId}),
                ...(departmentId && {departmentId}),
                ...(roleId && { roleId }),
                ...(pStatusId && { pStatusId }),
                ...(pageNumber && { pageNumber }),
                ...(pageSize && { pageSize }),
                ...(searchString && { searchString }),
                ...(fromDate && { fromDate }),
                ...(toDate && { toDate })
              }
            }),
            providesTags:["taskDocuments"]
    }),
      getDeptRrsOfficeDropdownList:builder.query({
            query: ()=> ({
                url:"taskdocument/dropdown/list",
              }),
            providesTags:["taskDocuments"]
      }),
    createNotifiedUsers: builder.mutation({
      query: (notifiedUsers) => ({
        url: "notifications/create",
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: notifiedUsers,
      }),
      invalidatesTags:['taskDocuments'],
    }),
    getNotificationList:builder.query({
            query: (employeeId:number)=> ({
                url:"notifications/list",
                params: {
                  employeeId:employeeId
                },
              }),
              
            providesTags:["taskDocuments"]
    }),

    getApprovalCount:builder.query({
       query: ({deptId,empId})=> ({
                url:'taskdocument/approval/count/',
                  params: {
                  deptId:deptId,
                  empId:empId
                
              },
            }),
            providesTags:["taskDocuments"]
    }),
     getConsolidatorForApproval:builder.query({
       query: ({employeeId,departmentId})=> ({
                url:'taskDocumentConsolidator/approval/list/',
                  params: {
                  employeeId:employeeId,
                  departmentId:departmentId
                
              },
            }),
            providesTags:["taskDocuments"]
    }),


  }),

});

export const {
useCreateTaskDocumentMutation,
useDeleteTaskDocumentMutation,
useCreateTaskDocumentStatusMutation,
useCreateConsolidatorForApprovalMutation,
useUpdateTaskDocumentStatusMutation,
useUpdateTaskDocumentStatusAssingedDeptMutation,
useUpdateTaskDocumentConsolidatorMutation,
useGetAllTaskDocumentsWithAssignedDepartmentCreatedByQuery,
useGetAllApprovedTaskDocumentsWithAssignedDepartmentByIdQuery,
useGetAllApprovedTaskDocumentsQuery,
useGetAllTaskDocumentsWithAssignedDepartmentByIdQuery,
useGetDeptRrsOfficeDropdownListQuery,
useGetConsolidatorForApprovalQuery,
useGetApprovalCountQuery,
useCreateNotifiedUsersMutation,
useGetNotificationListQuery,

} = taskDocumentApi;
export default taskDocumentApi;
