import React, { useState, useEffect } from 'react';
import { FaUsers, FaBriefcase } from "react-icons/fa";
import { IoCalendar } from "react-icons/io5";
import { MdForum } from "react-icons/md";
import axios from "axios";
import { baseUrl } from '../utils/globalurl';

const InfoCard = ({ title, count, Icon, className }) => (
  <div className="col-xxl-4 col-xl-6">
    <div className={`card info-card ${className}`}>
      <div className="card-body">
        <h5 className="card-title" dangerouslySetInnerHTML={{ __html: title }}></h5>
        <div className="d-flex align-items-center justify-content-center justify-content-sm-start">
          <div className="card-icon rounded-circle d-flex align-items-center justify-content-center">
            <Icon />
          </div>
          <div className="ps-3">
            <h6>{count}</h6>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const AdminHome = () => {
  const [counts, setCounts] = useState({
    alumni: 0,
    forums: 0,
    jobs: 0,
    upevents: 0,
    events: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCounts();
  }, []);

  const fetchCounts = async () => {
    try {
      setLoading(true);
      
      // Fetch counts from individual endpoints
      const [alumniRes, forumsRes, jobsRes, eventsRes] = await Promise.all([
        axios.get(`${baseUrl}/alumni`).catch(() => ({ data: [] })),
        axios.get(`${baseUrl}/forums`).catch(() => ({ data: [] })),
        axios.get(`${baseUrl}/jobs`).catch(() => ({ data: [] })),
        axios.get(`${baseUrl}/events`).catch(() => ({ data: [] }))
      ]);

      const alumniCount = Array.isArray(alumniRes.data) ? alumniRes.data.length : 0;
      const forumsCount = Array.isArray(forumsRes.data) ? forumsRes.data.length : 0;
      const jobsCount = Array.isArray(jobsRes.data) ? jobsRes.data.length : 0;
      const eventsData = Array.isArray(eventsRes.data) ? eventsRes.data : [];
      
      // Calculate upcoming events (events with future dates)
      const currentDate = new Date();
      const upcomingEventsCount = eventsData.filter(event => {
        if (!event.schedule) return false;
        try {
          const eventDate = new Date(event.schedule);
          return eventDate >= currentDate;
        } catch {
          return false;
        }
      }).length;

      setCounts({
        alumni: alumniCount,
        forums: forumsCount,
        jobs: jobsCount,
        upevents: upcomingEventsCount,
        events: eventsData.length
      });

    } catch (error) {
      console.error('Error fetching counts:', error);
      // Set default counts if API calls fail
      setCounts({
        alumni: 0,
        forums: 0,
        jobs: 0,
        upevents: 0,
        events: 0
      });
    } finally {
      setLoading(false);
    }
  };

  // Alternative: If you want to create a dedicated counts endpoint in backend
  const fetchCountsFromSingleEndpoint = async () => {
    try {
      // This would require creating a /dashboard/counts endpoint in your backend
      const res = await axios.get(`${baseUrl}/dashboard/counts`);
      setCounts(res.data);
    } catch (error) {
      console.error('Error fetching counts from dashboard endpoint:', error);
      // Fallback to individual API calls
      await fetchCounts();
    }
  };

  if (loading) {
    return (
      <section className="section dashboard cutommargin p-3">
        <div className="row">
          <div className="col-lg-10 m-2">
            <div className="row">
              <div className="col-12 text-center py-4">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">Loading dashboard data...</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="section dashboard cutommargin p-3">
        <div className="row">
          <div className="col-lg-10 m-2">
            <div className="row">
              <InfoCard 
                title={`Alumni <span>| Total</span>`} 
                count={counts.alumni} 
                Icon={FaUsers} 
                className="customers-card" 
              />
              <InfoCard 
                title="Forum Topics <span>| Total</span>" 
                count={counts.forums} 
                Icon={MdForum} 
                className="sales-card" 
              />
              <InfoCard 
                title="Posted Jobs <span>| Now</span>" 
                count={counts.jobs} 
                Icon={FaBriefcase} 
                className="revenue-card" 
              />
              <InfoCard 
                title="Upcoming Events <span>| Total</span>" 
                count={counts.upevents} 
                Icon={IoCalendar} 
                className="purple-card" 
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AdminHome;