import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import baseUrlString from "./baseUrlString";

const calendarEventApi = createApi({
  reducerPath: "calendarEventApi",
  baseQuery: fetchBaseQuery({

  baseUrl : baseUrlString.test 
  }),
  tagTypes:["calendarEvent"],
  endpoints: (builder) => ({
      createCalendarEvent: builder.mutation({
        query: (calendarData) => ({
          url: "calendar/create",
          method: "POST",
          headers: {
            "content-type": "application/json",
          },
          body: calendarData,
        }),
        invalidatesTags:['calendarEvent'],
      }),
      updateCalendarEvent: builder.mutation({
        query: (calendarData) => ({
          url: "calendar/update",
          method: "PUT",
          headers: {
            "content-type": "application/json",
          },
          body: calendarData,
        }),
        invalidatesTags:['calendarEvent'],
      }),
     
      getDetailsDropdownList:builder.query({
            query: ()=> ({
                url:"CalendarEventDepartment/list/dropdown",
              }),
            providesTags:["calendarEvent"]
      }),
      getCalendarEventList:builder.query({
            query: ()=> ({
                url:"Calendar/list",
              }),
            providesTags:["calendarEvent"]
      }),
      getCalendarEventFilterByEmpIdDeptIdList:builder.query({
            query: ({employeeId, departmentId})=> ({
                url:"Calendar/filterById/list",
                  params: {
                  employeeId,departmentId
                  },
              }),
            providesTags:["calendarEvent"]
      }),
      deleteCalendarEvent: builder.mutation({
        query: (calendarId) => ({
          url: `Calendar/delete/${calendarId}`,
          method: "DELETE",
          headers: {
            "content-type": "application/json",
          },
        }),
        invalidatesTags:['calendarEvent'],
      }), 
     
 
  }),
});

export const {
  useCreateCalendarEventMutation,
  useGetDetailsDropdownListQuery,
  useGetCalendarEventListQuery,
  useGetCalendarEventFilterByEmpIdDeptIdListQuery,
  useUpdateCalendarEventMutation,
  useDeleteCalendarEventMutation
  
  
  } = calendarEventApi;

export default calendarEventApi;
