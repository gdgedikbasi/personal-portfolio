
import '../styles/designs.css';
import DesignCard from '../components/DesignCard';

const designs=[
    {
        id:1,
        title:'Creative Poster',
        category:'Poster Design',
        image: '/images/designs/design-1.jpg',
    },
    {
        id: 2,
        title: 'Design Title',
        category: 'Social Media Design',
        image: '/images/designs/design-2.jpg',
    },
    {
        id: 3,
        title: 'Design Title',
        category: 'Brand Identity',
        image: '/images/designs/design-3.jpg',
    },
    {
        id: 4,
        title: 'Design Title',
        category: 'Editorial Design',
        image: '/images/designs/design-4.jpg',
    },
    {
        id: 5,
        title: 'Design Title',
        category: 'Graphic Design',
        image: '/images/designs/design-5.jpg',
    },
    {
        id: 6,
        title: 'Design Title',
        category: 'Digital Design',
        image: '/images/designs/design-6.jpg',
    },
];

function Designs(){
    return (
        <section className="designs-section" id="designs">
            <div className="designs-container">
                <div className="designs-heading">
                    <span className="section-label">✦ DESIGN PORTFOLIO</span>
                        <h2>A Collection of My Designs.</h2>

                        <p>
                            A selection of creative work, visual ideas and
                            designs that reflect my creative side.
                        </p>                   
                </div>

                <div className="designs-grid">
                    {designs.map((design)=>(
                        <DesignCard
                            key={design.id}
                            {...design}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Designs;