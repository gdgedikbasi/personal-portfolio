
import '../styles/development.css';
import ProjectCard from '../components/ProjectCard';

const projects=[
  {
    id:1,
    title:'ShopSphere',
    description:'An e-commerce web application featuring product listings, category filtering, shopping cart management, user authentication, and order management. It also includes an admin panel for product management and CRUD operations.',
    technologies:[
      'ASP.NET Core MVC',
      'C#',
      'Razor',
      'MSSQL',
      'HTML',
      'CSS',
      'JavaScript',
    ],
    image:'/images/projects/shopsphere-home.png',
    images:[
      '/images/projects/shopsphere-products.png',
    ],
    github:'https://github.com/gdgedikbasi/shopsphere-e-ticaret',
    demo:'',
  },
  {
    id:2,
    title:'Kitap Yurdu',
    description: 'A desktop-based bookstore management application that allows users to add, delete, update, search, and organize book records by category.',
    technologies:[
      'C#',
      'MSSQL',
      'Windows Forms'
    ],
    image:'/images/projects/kitapyurdu-kullanıcıbilgileri.png',
    images:[
      '/images/projects/kitapyurdu-rapor.png',
    ],
    github:'https://github.com/gdgedikbasi/kitap-yurdu',
    demo:'',
  },
   {
    id: 3,
    title: 'Lokanta-Kafe Takip',
    description:
      'A desktop-based restaurant and café management application designed to manage products, menus, tables, and orders, with record management operations.',
    technologies: [
      'C#',
      'Windows Forms',
      'MSSQL',
    ],
    image: '/images/projects/lokantakafe-home.png',
    images:[
      '/images/projects/lokantakafe-rapor.png',
    ],
    github: 'https://github.com/gdgedikbasi/lokanta-kafe-takip',
    demo: '',
  },
  {
    id: 4,
    title: 'Ürün Stok Paneli',
    description:
      'A web-based inventory management application featuring product and category management, Excel-based bulk import, automatic stock tracking, search and filtering, and an inventory dashboard.',
    technologies: [
      'ASP.NET Core MVC',
      'Entity Framework Core',
      'MSSQL',
      'EPPlus',
      'HTML',
      'CSS',
    ],
    image: '/images/projects/ürünstokpaneli-dashboard.png',
    images:[
      '/images/projects/ürünstokpaneli-ürünler.png',
    ],
    github: 'https://github.com/gdgedikbasi/UrunStokPaneli',
    demo: '',
  },
  {
    id: 5,
    title: 'Kişisel Takip Modülü',
    description:
      'A desktop application that brings personal information, expense tracking, and task management together. It includes CRUD operations, date-based task filtering, and graphical reports using pie and column charts.',
    technologies: [
      'C#',
      '.NET',
      'Windows Forms',
      'MSSQL',
    ],
    image: '/images/projects/kişiseltakipmodülü (1).png',
    images:[
      '/images/projects/kişiseltakipmodülü (2).png',
    ],
    github: 'https://github.com/gdgedikbasi/kisisel-takip-modulu',
    demo: '',
  },
  {
    id: 6,
    title: 'Smart Daily Planner',
    description:
      'A React-based productivity application featuring task management, priority levels, drag-and-drop sorting, calendar views, productivity statistics, and rule-based smart assistant suggestions.',
    technologies: [
      'React',
      'JavaScript',
      'Vite',
      'CSS',
      'Framer Motion',
      'Lucide React',
      'LocalStorage',
      'Vitest',
    ],
    image: '/images/projects/daily-planner (1).png',
    images:[
      '/images/projects/daily-planner (2).png',
    ],
    github: 'https://github.com/gdgedikbasi/daily-planner',
    demo: '',
  },
];

function Development(){
  return(
    <section className="development-section" id="development">
      <div className="development-container">
        <div className="development-heading">
          <span className="section-label">
            ✦ DEVELOPMENT PORTFOLIO
          </span>

          <h2>Things I've Built.</h2>

          <p>
            A collection of projects where I explore ideas,
            develop my skills and turn concepts into code.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              {...project}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Development;