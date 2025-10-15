import React, { useState, useMemo } from 'react';
import './App.css';

// --- DATA DEFINITIONS ---
type Role = 'Member' | 'Leader / HOD';

interface Component {
  name: string;
  type: 'Compulsory' | 'Optional';
  credit: number;
}

const componentsData: Component[] = [
    { name: 'PKR', type: 'Compulsory', credit: 4.0 },
    { name: 'BU KR', type: 'Compulsory', credit: 4.0 },
    { name: 'PKR Rank', type: 'Compulsory', credit: 2.0 },
    { name: 'BU KR Rank', type: 'Compulsory', credit: 2.0 },
    { name: 'Attendance', type: 'Compulsory', credit: 1.0 },
    { name: 'Weekly Report', type: 'Compulsory', credit: 0.2 },
    { name: 'Product Learning', type: 'Compulsory', credit: 0.5 },
    { name: 'Trainer', type: 'Optional', credit: 0.5 },
    { name: 'New Hire', type: 'Optional', credit: 0.5 },
    { name: 'Right Hire', type: 'Optional', credit: 0.5 },
    { name: 'Townhall', type: 'Optional', credit: 0.3 },
    { name: 'Celebration', type: 'Optional', credit: 0.4 },
    { name: 'Sports Attendee', type: 'Optional', credit: 0.5 },
    { name: 'Mentor Mentee', type: 'Optional', credit: 0.1 },
    { name: 'Daily Health Check', type: 'Optional', credit: 0.2 },
    { name: 'Support Task', type: 'Optional', credit: 0.2 },
    { name: 'PSC Owner', type: 'Optional', credit: 0.5 },
    { name: 'Recognition', type: 'Optional', credit: 0.2 },
    { name: 'AJT Academy', type: 'Optional', credit: 0.5 },
    { name: 'Top Leaders', type: 'Optional', credit: 2.0 },
];

const fixedQuantities: { [key: string]: number } = {
    'PKR': 13, 'BU KR': 13, 'PKR Rank': 13, 'BU KR Rank': 13,
    'Attendance': 13, 'Weekly Report': 13, 'Product Learning': 3,
};

const compulsoryComponents = componentsData.filter(c => c.type === 'Compulsory');
const optionalComponents = componentsData.filter(c => c.type === 'Optional');

const compulsoryScore = compulsoryComponents.reduce((total, comp) => {
    return total + (comp.credit * (fixedQuantities[comp.name] || 0));
}, 0);

// --- HELPER FUNCTIONS ---
const getReward = (score: number): string => {
    if (score >= 195) return "GRAB Credit RM400 + 4 stickers";
    if (score >= 190) return "GRAB Credit RM400 + 3 stickers";
    if (score >= 185) return "GRAB Credit RM300 + 3 stickers";
    if (score >= 180) return "GRAB Credit RM200 + 2 stickers";
    if (score >= 175) return "GRAB Credit RM100 + 1 sticker";
    return "No reward yet. Keep going!";
};

// --- UI COMPONENTS ---

const RoleSelectionScreen = ({ onSelectRole }: { onSelectRole: (role: Role) => void }) => (
    <div className="role-selection-container">
        <h2>Select Your Role</h2>
        <p>Your role determines your target credit score for the quarter.</p>
        <div className="d-grid gap-2 col-md-6 mx-auto">
            <button className="btn btn-primary btn-lg" onClick={() => onSelectRole('Member')}>Member</button>
            <button className="btn btn-secondary btn-lg" onClick={() => onSelectRole('Leader / HOD')}>Leader / HOD</button>
        </div>
    </div>
);

const CalculatorScreen = ({ role, onBack }: { role: Role, onBack: () => void }) => {
    const [optionalQuantities, setOptionalQuantities] = useState<{ [key: string]: number }>({});
    const target = role === 'Member' ? 175 : 185;

    const optionalScore = useMemo(() => {
        return Object.entries(optionalQuantities).reduce((total, [name, quantity]) => {
            const component = optionalComponents.find(c => c.name === name);
            if (component) {
                return total + (component.credit * quantity);
            }
            return total;
        }, 0);
    }, [optionalQuantities]);

    const totalCredits = compulsoryScore + optionalScore;

    const handleQuantityChange = (componentName: string, value: string) => {
        const quantity = parseInt(value, 10);
        if (!isNaN(quantity) && quantity >= 0 && quantity <= 5) {
            setOptionalQuantities(prev => ({ ...prev, [componentName]: quantity }));
        }
    };

    const handleReset = () => setOptionalQuantities({});

    return (
        <>
            <div className="target-header">
                🎯 Your target: {target} points
                <button className="btn btn-link btn-sm" onClick={onBack}>(Change Role)</button>
            </div>
            
            <div className="calculator-grid">
                <h2 className="category-title">Compulsory Components</h2>
                <div className="row component-row-header">
                    <div className="col-5">Component</div>
                    <div className="col-3 text-center">Credit/Unit</div>
                    <div className="col-4 text-center">Times</div>
                </div>
                {compulsoryComponents.map(comp => (
                    <div className="row component-row align-items-center" key={comp.name}>
                        <div className="col-5">{comp.name}</div>
                        <div className="col-3 text-center">{comp.credit.toFixed(1)}</div>
                        <div className="col-4 text-center fw-bold">{fixedQuantities[comp.name]}</div>
                    </div>
                ))}
            </div>

            <div className="calculator-grid mt-4">
                <h2 className="category-title">Optional Components</h2>
                <div className="row component-row-header">
                    <div className="col-5">Component</div>
                    <div className="col-3 text-center">Credit/Unit</div>
                    <div className="col-4 text-center">Times</div>
                </div>
                {optionalComponents.map(comp => (
                    <div className="row component-row align-items-center" key={comp.name}>
                        <div className="col-5">{comp.name}</div>
                        <div className="col-3 text-center">{comp.credit.toFixed(1)}</div>
                        <div className="col-4 d-flex justify-content-center">
                            <input
                                type="number" className="form-control quantity-input"
                                min="0" max="5" value={optionalQuantities[comp.name] || 0}
                                onChange={(e) => handleQuantityChange(comp.name, e.target.value)}
                            />
                        </div>
                    </div>
                ))}
            </div>

            <div className="total-score-footer">
                <h3>Total Score Breakdown</h3>
                <p>Compulsory: {compulsoryScore.toFixed(2)} + Optional: {optionalScore.toFixed(2)}</p>
                <h3 className="mb-3">Total Credits: {totalCredits.toFixed(2)}</h3>
                
                {totalCredits >= target ? (
                    <div className="alert alert-success mt-3">🎉 You’ve reached your target! 🎉</div>
                ) : (
                    <div className="alert alert-warning mt-3">⚠️ You haven’t reached the target yet. Keep going!</div>
                )}

                <div className="reward-section mt-4">
                    <h4>Your Potential Reward:</h4>
                    <p className="reward-text">{getReward(totalCredits)}</p>
                </div>

                <div className="eligibility-note mt-3">
                    <small>
                        <strong>Eligibility Note:</strong><br/>
                        Members must reach ≥175 credit score + C-PSC 2.0 to qualify.<br/>
                        Leaders/HODs must reach ≥185 credit score + C-PSC 2.0 to qualify.
                    </small>
                </div>

                <button className="btn btn-danger mt-4" onClick={handleReset}>Reset Optional</button>
            </div>
        </>
    );
};

// --- MAIN APP COMPONENT ---

function App() {
    const [role, setRole] = useState<Role | null>(null);

    return (
        <div className="App">
            <header className="app-header">
                <div className="container">
                    <h1>PSC Credit Score Calculator</h1>
                </div>
            </header>
            <main className="container mt-4">
                {role ? 
                    <CalculatorScreen role={role} onBack={() => setRole(null)} /> : 
                    <RoleSelectionScreen onSelectRole={setRole} />
                }
            </main>
        </div>
    );
}

export default App;