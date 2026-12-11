import { useEffect, useState } from 'react';

import getCards from '../services/cardService';

function DashboardCards() {
    const [cards, setCards] = useState([]);
    const [loading, setLoading] = useState(true);

    const scopeId = window.themeDisplay?.getScopeGroupId();

    useEffect(() => {
        const fetchCards = async () => {
            try {
                setLoading(true);

                const response = await getCards({
                    scopeId,
                });

                console.log('Cards API Response:', response);

                setCards(response.items || []);
            }
            catch (error) {
                console.error('Failed to fetch cards:', error);
            }
            finally {
                setLoading(false);
            }
        };

        if (scopeId) {
            fetchCards();
        }
    }, [scopeId]);

    if (loading) {
        return (
            <div className="dashboard-cards-loading">
                Loading cards...
            </div>
        );
    }

    return (
        <section className="dashboard-cards">

            <div className="dashboard-cards-header">
                <div>
                    <h2>Quick Access</h2>
                    <p>
                        Access your frequently used resources.
                    </p>
                </div>
            </div>

            <div className="dashboard-cards-grid">

                {cards.map((card) => (
                    <article
                        className="dashboard-card"
                        key={card.id}
                    >

                        <div className="dashboard-card-image">
                            {card.cardImage?.fileURL && (
                                <img
                                    src={card.cardImage.fileURL}
                                    alt={
                                        card.cardImage.alternativeText ||
                                        card.title
                                    }
                                />
                            )}
                        </div>

                        <div className="dashboard-card-content">
                        <a href={/card.id/}>
                            <h3>
                                {card.title}
                            </h3>
                        </a>
                            <p>
                                {card.cardDescription}
                            </p>

                            <button
                                type="button"
                                className="dashboard-card-link"
                            >
                                Explore
                                <span aria-hidden="true">
                                    →
                                </span>
                            </button>

                        </div>

                    </article>
                ))}

            </div>

        </section>
    );
}

export default DashboardCards;