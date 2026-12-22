import Card from './assets/components/Card.jsx'
import './App.css'

const App = () => {
  const jobs = [
    { brandLogo: 'https://www.google.com/s2/favicons?domain=amazon.com&sz=128', companyName: 'Amazon', datePosted: '5 days ago', post: 'Senior UI Designer', tag1: 'Part Time', tag2: 'Senior Level', pay: '$60/hr', location: 'Mumbai, India' },
    { brandLogo: 'https://www.google.com/s2/favicons?domain=google.com&sz=128', companyName: 'Google', datePosted: '2 days ago', post: 'Frontend Developer', tag1: 'Full Time', tag2: 'Junior Level', pay: '$45/hr', location: 'Bengaluru, India' },
    { brandLogo: 'https://www.google.com/s2/favicons?domain=meta.com&sz=128', companyName: 'Meta', datePosted: '10 weeks ago', post: 'React Developer', tag1: 'Full Time', tag2: 'Mid Level', pay: '$55/hr', location: 'Gurugram, India' },
    { brandLogo: 'https://www.google.com/s2/favicons?domain=apple.com&sz=128', companyName: 'Apple', datePosted: '3 weeks ago', post: 'iOS Developer', tag1: 'Full Time', tag2: 'Senior Level', pay: '$65/hr', location: 'Hyderabad, India' },
    { brandLogo: 'https://www.google.com/s2/favicons?domain=netflix.com&sz=128', companyName: 'Netflix', datePosted: '1 week ago', post: 'Backend Engineer', tag1: 'Full Time', tag2: 'Senior Level', pay: '$70/hr', location: 'Mumbai, India' },
    { brandLogo: 'https://www.google.com/s2/favicons?domain=microsoft.com&sz=128', companyName: 'Microsoft', datePosted: '6 days ago', post: 'Software Engineer', tag1: 'Full Time', tag2: 'Junior Level', pay: '$40/hr', location: 'Noida, India' },
    { brandLogo: 'https://www.google.com/s2/favicons?domain=nvidia.com&sz=128', companyName: 'NVIDIA', datePosted: '4 weeks ago', post: 'AI Engineer', tag1: 'Full Time', tag2: 'Mid Level', pay: '$68/hr', location: 'Pune, India' },
    { brandLogo: 'https://www.google.com/s2/favicons?domain=adobe.com&sz=128', companyName: 'Adobe', datePosted: '12 days ago', post: 'Product Designer', tag1: 'Part Time', tag2: 'Junior Level', pay: '$35/hr', location: 'Noida, India' },
    { brandLogo: 'https://www.google.com/s2/favicons?domain=oracle.com&sz=128', companyName: 'Oracle', datePosted: '2 weeks ago', post: 'Cloud Engineer', tag1: 'Full Time', tag2: 'Mid Level', pay: '$48/hr', location: 'Bengaluru, India' },
    { brandLogo: 'https://www.google.com/s2/favicons?domain=salesforce.com&sz=128', companyName: 'Salesforce', datePosted: '8 weeks ago', post: 'Data Analyst', tag1: 'Part Time', tag2: 'Junior Level', pay: '$32/hr', location: 'Hyderabad, India' },
  ]
  return (
    <div className="parent">
      {jobs.map(function (elem) {
        return <Card key={elem.companyName} {...elem} />
      })}
    </div>
  )
}

export default App