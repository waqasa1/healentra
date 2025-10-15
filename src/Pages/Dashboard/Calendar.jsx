import * as React from 'react';
import dayjs from 'dayjs';
import { DemoContainer, DemoItem } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';

const Calendar = () => {
    return (
        <div style={{backgroundColor:'white', borderRadius:'15px', padding:'5px', width:'100%', display:'flex', justifyContent:'center'}}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DemoContainer components={['DateCalendar', 'DateCalendar']}>
                <DemoItem >
                    <p style={{fontSize:'20px', fontWeight:'bold'}}>Calendar</p>
                    <DateCalendar defaultValue={dayjs('2022-04-17')} />
                </DemoItem>
            </DemoContainer>
        </LocalizationProvider>
        </div>
    )
}

export default Calendar
