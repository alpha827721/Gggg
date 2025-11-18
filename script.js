// Time period data
const timePeriodData = {
    today: {
        new_members: 12,
        earnings: 1245,
        period: "Today"
    },
    "7days": {
        new_members: 68,
        earnings: 8923,
        period: "Last 7 Days"
    },
    "30days": {
        new_members: 245,
        earnings: 32456,
        period: "Last 30 Days"
    },
    "60days": {
        new_members: 485,
        earnings: 78654,
        period: "Last 60 Days"
    }
};

let currentPeriod = "today";

document.addEventListener('DOMContentLoaded', function() {
    // Time Period Buttons
    document.querySelectorAll('.time-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const period = this.getAttribute('data-period');
            switchTimePeriod(period);
        });
    });

    // Close Button
    document.querySelector('.close-btn').addEventListener('click', () => {
        alert('Close - go back');
    });

    // Action Button (Download/Share)
    document.querySelector('.action-btn').addEventListener('click', () => {
        alert('Download/Export options');
    });

    // Initial update
    updateStats();
});

function switchTimePeriod(period) {
    currentPeriod = period;
    
    // Update active button
    document.querySelectorAll('.time-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-period') === period) {
            btn.classList.add('active');
        }
    });
    
    updateStats();
}

function updateStats() {
    const data = timePeriodData[currentPeriod];
    
    // Update new members
    document.getElementById('newMembersValue').textContent = data.new_members.toLocaleString();
    
    // Update earnings
    const earningsFormatted = data.earnings.toLocaleString('en-US');
    document.getElementById('earningsValue').textContent = '+' + earningsFormatted;
}

console.log('Echipa Professional Stats - Ready!');
