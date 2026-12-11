import { useEffect, useMemo, useState } from "react";
import { calendarEventModel } from "../../../Interfaces/calendarEventModel";
import getTodayDate from "../../../Helpers/getTodayDate";
import { eventSegmentModel } from "../../../Interfaces/eventSegmentModel";
import AddEvent from "./Actions/AddEvent";

import formatDate from "../../../Helpers/formatDate";
import toDateOnly from "../../../Helpers/toDateOnly";
import ShowDetailsModal from "../Task/HomeMonitoringPage/ShowDetailsModal";
import EditEvent from "./Actions/EditEvent";
import calendarDeptEmpModel from "../../../Interfaces/CalendarModel/calendarDeptEmpModel";
import calendarEventModelWithDeptANdEmp from "../../../Interfaces/CalendarModel/calendarEventModelWithDeptANdEmp";
import CalendarDeleteModal from "./Actions/CalendarDeleteModal";

interface props{
  events: calendarEventModel[];
  weekDays:any[];
  year:any;
  month:any;
  employeeId:number;
}

function CalendarTable({events, weekDays, year, month,employeeId}:props) {



//console.log("Events is Array:", events);
const getCalendarDays = (year: number, month: number) => {
  
  const firstDay = new Date(year, month, 1);
  const firstDayOfWeek = firstDay.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const previousMonthDays = new Date(year, month, 0).getDate();
  const days = [];
  // Previous month
  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
    days.push({
      date: new Date(year, month - 1, previousMonthDays - i),
      currentMonth: false,
    });
  }
  // Current month
  for (let day = 1; day <= daysInMonth; day++) {
    days.push({
      date: new Date(year, month, day),
      currentMonth: true,
    });
  }
  // Next month
  let nextDay = 1;
  while (days.length < 42) {
    days.push({
      date: new Date(year, month + 1, nextDay),
      currentMonth: false,
    });
    nextDay++;
  }
  return days;
}

const calendarDays = useMemo(
    () => getCalendarDays(year, month),
    [year, month]
);

const [isModalOpen, setIsModalOpen] = useState(false);
const [isModalOpenEdit, setIsModalOpenEdit] = useState(false);
const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
const[getCalendarId, setGetCalendarId] = useState(0);
 
const [getEmployeeId, setGetEmployeeId] = useState(Number);
const closeModal = () => {
      setIsModalOpen(false);
      setIsModalOpenEdit(false);
      setIsDeleteModalOpen(false);
};

const handleAddEvent = async() =>{
      setIsModalOpen(true);
      setIsModalOpenEdit(true);
      setGetEmployeeId(employeeId)
      //console.log("evetns"+getEventSegments(calendarDays));
}
const handleDelete = (calendarId:number) => {
  setIsDeleteModalOpen(true);
  setGetCalendarId(calendarId);
};

const eventsOverlap = (
  first: calendarEventModel,
  second: calendarEventModel
) => {
  const firstStart = toDateOnly(first.dateStart);
  const firstEnd = toDateOnly(first.dateEnd);

  const secondStart = toDateOnly(second.dateStart);
  const secondEnd = toDateOnly(second.dateEnd);

  return (
    firstStart <= secondEnd &&
    secondStart <= firstEnd
  );
};

const assignEventLanes = (
  weekEvents: calendarEventModel[]
) => {
  const lanes: calendarEventModel[][] = [];

  const sortedEvents = [...weekEvents].sort(
    (a, b) => {
      const startA = toDateOnly(a.dateStart).getTime();
      const startB = toDateOnly(b.dateStart).getTime();

      return startA - startB;
    }
  );

  return sortedEvents.map((event) => {

    let laneIndex = 0;

    while (
      lanes[laneIndex]?.some((existingEvent) =>
        eventsOverlap(event, existingEvent)
      )
    ) {
      laneIndex++;
    }

    if (!lanes[laneIndex]) {
      lanes[laneIndex] = [];
    }

    lanes[laneIndex].push(event);

    return {
      event,
      lane: laneIndex,
    };
  });
};

const getEventSegments = (
  calendarDays: {
    date: Date;
    currentMonth: boolean;
  }[]
): eventSegmentModel[] => {
  const segments: eventSegmentModel[] = [];
  // 6 rows x 7 days
  for (let week = 0; week < 5; week++) {
    const weekStartIndex = week * 7;
    const weekEndIndex = weekStartIndex + 6;
    const weekStart = calendarDays[weekStartIndex].date;
    const weekEnd = calendarDays[weekEndIndex].date;
    //const currentMonth = calendarDays[week].currentMonth;
    /*
     * Get events that appear during this week
     */
    const weekEvents = events.filter((event) => {
      const eventStart = toDateOnly(event.dateStart);
      const eventEnd = toDateOnly(event.dateEnd);
        return (
          eventStart <= weekEnd &&
          eventEnd >= weekStart
        );
    });
    /*
     * Assign vertical lanes
     */
    //console.log("start"+weekEvents);
    const laneResults =
      assignEventLanes(weekEvents);
      laneResults.forEach(({ event, lane }) => {
      const eventStart =
        toDateOnly(event.dateStart);
      const eventEnd =
        toDateOnly(event.dateEnd);
      
      const currentMonth = new Date(event.dateStart).getMonth() === new Date().getMonth();
      /*
       * Don't allow event to extend
       * outside current calendar week.
       */
      const visibleStart =
        eventStart < weekStart
          ? weekStart
          : eventStart;
      const visibleEnd =
        eventEnd > weekEnd
          ? weekEnd
          : eventEnd;
      /*
       * Find column positions
       */
      const startIndex =
        calendarDays.findIndex(
          (day) =>
            day.date.getTime() ===
            visibleStart.getTime()
        );
      const endIndex =
        calendarDays.findIndex(
          (day) =>
            day.date.getTime() ===
            visibleEnd.getTime()
        );
      if (startIndex === -1 || endIndex === -1) {
        return;
      }
      const columnStart =
        startIndex % 7;
      const columnEnd =
        endIndex % 7;
      const span =
        columnEnd - columnStart + 1;
      segments.push({
          event,
          startIndex: columnStart,
          span,
          week,
          lane,
          currentMonth: currentMonth,
          row: 0
      });
    });
   // console.log("lanesReulst", laneResults);
  }

  return segments;
};

const [calendarDeptData, setCalendarDeptData] = useState<calendarEventModelWithDeptANdEmp>();
const ShowDetails = ((eventData:calendarEventModel) =>{
  //console.log(eventData);
  const convertedData: calendarEventModelWithDeptANdEmp = {
        id: eventData.id,
        title: eventData.title,
        dateStart: eventData.dateStart,
        dateEnd: eventData.dateEnd,
        timeStart: eventData.timeStart ?? null,
        timeEnd: eventData.timeEnd ?? null,
        color: eventData.color,
        createdByEmployeeId:eventData.createdByEmployeeId,
        departmentIds: eventData.calendarEventDepartments.map(
                            dept => dept.departmentId
                        ),
        employeeIds: eventData.calendarEventEmployees.map(emp => emp.employeeId)
    };
    setCalendarDeptData(convertedData);
    setIsModalOpenEdit(true);
    //setIsDeleteModalOpen(true);
});

  return (
     
    <div>
      {
        isModalOpen && <> <AddEvent isOpen={isModalOpen} closeModal={closeModal} employeeId={getEmployeeId}/>
        </>
      }
      {
         isModalOpenEdit && <> <EditEvent isOpen={isModalOpenEdit} closeModal={closeModal} calendarDeptData={calendarDeptData}/>
        </>

      }
           {
          isDeleteModalOpen && <>
          <CalendarDeleteModal
          isOpen={isDeleteModalOpen}
          closeModal={closeModal} 
          //onSuccess={handleStatusSuccess}
          calendarId={getCalendarId}
          />
          </>
        }
       

      {/* Week Header */}
      <div className="week-header">
        {weekDays.map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>
      <div className="calendar-wrapper">

        {/* Calendar cells */}
        <div className="calendar-grid">

          {calendarDays.map(
            ({ date, currentMonth }, index) => {

              const dateString = formatDate(date);

              const isToday =
                dateString === getTodayDate;

              return (
                <div
                  className={`calendar-cell ${!currentMonth
                    ? "outside-month"
                    : ""
                    }`}
                  key={index}
                >
                  <div
                    className={`day-number ${isToday
                      ? "today-number"
                      : ""
                      }`}
                    onClick={() =>
                      handleAddEvent()
                    }
                  >
                    {!currentMonth ? "" : date.getDate()}
                  </div>

                </div>
              );
            }
          )}
        </div>
        {/* Event layer */}
        <div className="events-layer">
      
          {getEventSegments(calendarDays).map(
            (segment, index) => {
              const event = segment.event;
              const currentMonth = segment.currentMonth;
              //console.log(event);
              return (
                // currentMonth &&
                <div
                  key={`${event.id}-${index}`}
                  className={`calendar-event event-${event.color}`}
                  style={{
                    gridColumn: `${segment.startIndex + 1
                      } / span ${segment.span}`,
                    gridRow:
                      segment.week + 1,
                    top:
                      34 +
                      segment.lane * 24,
                  }}
                >
                   <a style={{cursor:'pointer'}} 
                         onClick={() => handleDelete(event.id)}>
                            <i className="bi bi-trash text-danger"></i>
                    </a> 
                  <span className="event-title">
                    <a type="button"
                            className="btn btn-sm me-2 fontColor"
                           
                      onClick={() => ShowDetails(event)}>
                      {event.title}
                    </a>
                  </span>

                  {event.timeStart && (
                    <span className="event-time"
                      data-toggle="popover" data-placement="top"
                              data-content="Vivamus sagittis lacus vel augue laoreet rutrum faucibus."
                      >
                      {event.timeStart}
                    </span>
                  )}
                </div>
              );
            }
          )}

        </div>

      </div>

    </div>

  )
}

export default CalendarTable