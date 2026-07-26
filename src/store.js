import GlobalState from 'react-global-state-management';
const calendarState = GlobalState({
  day: {
    dayPressed: false,
    date: ""
  },
  calendar: {
  }
});
export {
  calendarState
}