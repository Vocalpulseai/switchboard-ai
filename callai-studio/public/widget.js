(function () {
  var scriptTag = document.currentScript;
  var agentId = scriptTag.getAttribute("data-agent-id");
  var apiOrigin = new URL(scriptTag.src).origin;

  if (!agentId) {
    console.error("Switchboard widget: missing data-agent-id attribute");
    return;
  }

  var history = [];
  var open = false;

  var bubble = document.createElement("button");
  bubble.textContent = "💬";
  Object.assign(bubble.style, {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    width: "56px",
    height: "56px",
    borderRadius: "50%",
    border: "none",
    background: "#ffb454",
    fontSize: "22px",
    cursor: "pointer",
    boxShadow: "0 6px 18px rgba(0,0,0,0.25)",
    zIndex: 999999,
  });

  var panel = document.createElement("div");
  Object.assign(panel.style, {
    position: "fixed",
    bottom: "86px",
    right: "20px",
    width: "320px",
    height: "420px",
    background: "#0e1420",
    border: "1px solid #2a3548",
    borderRadius: "14px",
    display: "none",
    flexDirection: "column",
    overflow: "hidden",
    fontFamily: "Inter, system-ui, sans-serif",
    boxShadow: "0 12px 32px rgba(0,0,0,0.35)",
    zIndex: 999999,
  });

  var log = document.createElement("div");
  Object.assign(log.style, {
    flex: "1",
    overflowY: "auto",
    padding: "14px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  });

  var form = document.createElement("form");
  Object.assign(form.style, {
    display: "flex",
    borderTop: "1px solid #2a3548",
  });

  var input = document.createElement("input");
  input.placeholder = "Type a message…";
  Object.assign(input.style, {
    flex: "1",
    border: "none",
    outline: "none",
    background: "transparent",
    color: "#ede8dc",
    padding: "12px",
    fontSize: "14px",
  });

  var send = document.createElement("button");
  send.type = "submit";
  send.textContent = "Send";
  Object.assign(send.style, {
    border: "none",
    background: "#ffb454",
    color: "#1a1305",
    fontWeight: "600",
    padding: "0 16px",
    cursor: "pointer",
  });

  form.appendChild(input);
  form.appendChild(send);
  panel.appendChild(log);
  panel.appendChild(form);

  function addBubble(role, text) {
    var el = document.createElement("div");
    el.textContent = text;
    Object.assign(el.style, {
      alignSelf: role === "user" ? "flex-end" : "flex-start",
      background: role === "user" ? "#4fbda6" : "#1a2334",
      color: role === "user" ? "#06211c" : "#ede8dc",
      padding: "8px 12px",
      borderRadius: "12px",
      maxWidth: "80%",
      fontSize: "14px",
      lineHeight: "1.5",
    });
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
  }

  bubble.addEventListener("click", function () {
    open = !open;
    panel.style.display = open ? "flex" : "none";
    if (open && history.length === 0) {
      fetchGreetingPlaceholder();
    }
  });

  function fetchGreetingPlaceholder() {
    // No dedicated greeting endpoint — the agent's first reply arrives once
    // the visitor sends a message. Show a neutral opening cue instead.
    addBubble("assistant", "Hi! Ask me anything.");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text) return;
    input.value = "";
    addBubble("user", text);
    history.push({ role: "user", content: text });

    fetch(apiOrigin + "/api/chat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ agentId: agentId, messages: history }),
    })
      .then(function (res) {
        return res.json();
      })
      .then(function (data) {
        var reply = data.reply || data.error || "Something went wrong.";
        addBubble("assistant", reply);
        history.push({ role: "assistant", content: reply });
      })
      .catch(function () {
        addBubble("assistant", "Could not reach the agent right now.");
      });
  });

  document.body.appendChild(panel);
  document.body.appendChild(bubble);
})();
