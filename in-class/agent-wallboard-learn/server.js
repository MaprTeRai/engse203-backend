const express = require('express');

const app = express();

const PORT = 3001;

const agents = [
  {
    id: "TE001",
    name: "เทวดา สายฟ้า",
    status: "Available",
    loginTime: new Date("2025-09-02T08:00:00"),
    statusChange: new Date("2025-09-02T09:00:00"),
    Role: "Admin",
    HandledCalls: 10           
  },
  {
    id: "TE002",
    name: "เทพี จันทร์เจ้า",
    status: "Active",
    loginTime: new Date("2025-09-02T08:30:00"),
    lastStatusChange: new Date("2025-09-02T09:30:00"),
    Role: "User",
    HandledCalls: 5
  },
  {
    id: "TE003",
    name: "อัศวิน แห่งรัตติกาล",
    status: "Wrap Up",
    loginTime: new Date("2025-09-02T09:00:00"),
    lastStatusChange: new Date("2025-09-02T10:00:00"),
    Role: "User",
    HandledCalls: 7
  }
];

app.use(express.json());

//URL: http://localhost:3001/api/agents/A001/status
app.patch('/api/agents/:code/status', (req, res) => {
    // Step 1
    const agentCode = req.params.code; 

    // Step 2
    const newStatus = req.body.status;
    
    console.log('Agent Code:', agentCode);
    console.log('New Status:', newStatus);
    
    // Step 3
    const agent = agents.find(a => a.id === agentCode);
    
    console.log('found agent:', agent);

    // Step 4
    if (!agent) {
        return res.status(404).json({
            success: false,
            error: "Agent not found"
        });
    }

     // Step 5
    const validStatuses = ["Available", "Active", "Wrap Up", "Not Ready", "Offline"];
    if (!validStatuses.includes(newStatus)) {
        return res.status(400).json({
            success: false,
            error: "Invalid status",
            validStatuses: validStatuses
        });
    }  
    
    // Step 6
    const oldStatus = agent.status;

    // Step 7
    agent.status = newStatus;
    agent.lastStatusChange = new Date();
    
    console.log('current agent :', agent);

    // Step 8
    res.json({
        success: true,
        message: `Agent ${agentCode} status changed from ${oldStatus} to ${newStatus}`,
        data: agent
    });

});


app.get('/api/agents', (req, res) => {
   
    res.json({
        success: true,    
        data: agents,       
        count: agents.length,       
        timestamp: new Date().toISOString()   
    });

});

app.get('/api/agents/count', (req, res) => {
   
    res.json({
        success: true,     
        count: agents.length,       
        timestamp: new Date().toISOString()    
    });

});


app.get('/', (req, res) => {
    res.send(`Hello Agent Wallboard!`);
});

app.get('/hello', (req, res) => {
    res.send(`Hello Nigger!`);
});

app.get('/health', (req, res) => {
    res.send({ 
        status: 'OK', 
        timestamp: new Date().toISOString() 
    });
});

app.patch('/api/agents/:code/status', (req, res) => {
    const agentCode = req.params.code;
    const newStatus = req.body.status;

    const agent = agents.find(a => a.id === agentCode);
    if (!agent) return res.status(404).json({ success: false, error: "Agent not found" });

    const oldStatus = agent.status;

    const validStatuses = ["Available", "Active", "Wrap Up", "Not Ready", "Offline"];
    if (!validStatuses.includes(newStatus)) {
        return res.status(400).json({ success: false, error: "Invalid status", validStatuses });
    }

    agent.status = newStatus;
    agent.lastStatusChange = new Date();

    console.log(`[${new Date().toISOString()}] Agent ${agentCode}: ${oldStatus} → ${newStatus}`);

    res.json({
        success: true,
        message: `Agent ${agentCode} status changed from ${oldStatus} to ${newStatus}`,
        data: agent
    });
});

// Agent Login
app.post('/api/agents/:code/login', (req, res) => {
    const agentCode = req.params.code;
    const name = req.body?.name || "Unknown";

    let agent = agents.find(a => a.id === agentCode);
    if (!agent) {
        agent = { id: agentCode, name, status: "Available", loginTime: new Date() };
        agents.push(agent);
    } else {
        agent.name = name;
        agent.status = "Available";
        agent.loginTime = new Date();
    }

    res.json({ success: true, message: `Agent ${agentCode} logged in`, data: agent });
});

// Logout
app.post('/api/agents/:code/logout', (req, res) => {
    const agentCode = req.params.code;

    const agent = agents.find(a => a.id === agentCode);
    if (!agent) return res.status(404).json({ success: false, error: "Agent not found" });

    agent.status = "Offline";
    delete agent.loginTime;

    res.json({ success: true, message: `Agent ${agentCode} logged out`, data: agent });
});



// Agent Logout
app.post('/api/agents/:code/logout', (req, res) => {
    const agentCode = req.params.code;

    const agent = agents.find(a => a.code === agentCode);

    if (!agent) {
        return res.status(404).json({ success: false, error: "Agent not found" });
    }

    agent.status = "Offline";
    delete agent.loginTime;

    res.json({ success: true, message: `Agent ${agentCode} logged out`, data: agent });
});


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});