class EAPrompterDashboard {
  constructor() {
    this.currentTheme = localStorage.getItem("theme") || "light"
    this.currentPage = "dashboard"
    this.init()
  }

  init() {
    this.setupTheme()
    this.setupNavigation()
    this.setupSidebar()
    this.setupEventListeners()
    this.loadPage(this.currentPage)
  }

  setupTheme() {
    document.documentElement.setAttribute("data-bs-theme", this.currentTheme)
    this.updateThemeIcon()
  }

  updateThemeIcon() {
    const themeToggle = document.getElementById("themeToggle")
    const icon = themeToggle.querySelector("i")

    if (this.currentTheme === "dark") {
      icon.className = "bi bi-moon-fill"
    } else {
      icon.className = "bi bi-sun-fill"
    }
  }

  toggleTheme() {
    this.currentTheme = this.currentTheme === "light" ? "dark" : "light"
    document.documentElement.setAttribute("data-bs-theme", this.currentTheme)
    localStorage.setItem("theme", this.currentTheme)
    this.updateThemeIcon()

    // Add smooth transition effect
    document.body.style.transition = "background-color 0.3s ease, color 0.3s ease"
    setTimeout(() => {
      document.body.style.transition = ""
    }, 300)
  }

  setupNavigation() {
    const navLinks = document.querySelectorAll(".sidebar .nav-link")

    navLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault()
        const page = link.getAttribute("data-page")
        this.loadPage(page)
        this.setActiveNavLink(link)

        // Close sidebar on mobile after navigation
        if (window.innerWidth < 992) {
          this.closeSidebar()
        }
      })
    })
  }

  loadPage(pageName) {
    // Hide all pages
    const pages = document.querySelectorAll(".page")
    pages.forEach((page) => {
      page.classList.remove("active")
    })

    // Show selected page
    const targetPage = document.getElementById(`${pageName}-page`)
    if (targetPage) {
      targetPage.classList.add("active")
      targetPage.classList.add("fade-in")
      this.currentPage = pageName
    }
  }

  setActiveNavLink(activeLink) {
    // Remove active class from all nav links
    const navLinks = document.querySelectorAll(".sidebar .nav-link")
    navLinks.forEach((link) => {
      link.classList.remove("active")
    })

    // Add active class to clicked link
    activeLink.classList.add("active")
  }

  setupSidebar() {
    const sidebar = document.getElementById("sidebar")
    const sidebarOverlay = document.getElementById("sidebarOverlay")
    const mobileSidebarToggle = document.getElementById("mobileSidebarToggle")
    const sidebarToggle = document.getElementById("sidebarToggle")

    // Mobile sidebar toggle
    if (mobileSidebarToggle) {
      mobileSidebarToggle.addEventListener("click", () => {
        this.toggleSidebar()
      })
    }

    // Sidebar close button
    if (sidebarToggle) {
      sidebarToggle.addEventListener("click", () => {
        this.closeSidebar()
      })
    }

    // Overlay click to close sidebar
    if (sidebarOverlay) {
      sidebarOverlay.addEventListener("click", () => {
        this.closeSidebar()
      })
    }

    // Handle window resize
    window.addEventListener("resize", () => {
      if (window.innerWidth >= 992) {
        this.closeSidebar()
      }
    })
  }

  toggleSidebar() {
    const sidebar = document.getElementById("sidebar")
    const overlay = document.getElementById("sidebarOverlay")

    sidebar.classList.toggle("active")
    overlay.classList.toggle("active")
  }

  closeSidebar() {
    const sidebar = document.getElementById("sidebar")
    const overlay = document.getElementById("sidebarOverlay")

    sidebar.classList.remove("active")
    overlay.classList.remove("active")
  }

  setupEventListeners() {
    // Theme toggle
    const themeToggle = document.getElementById("themeToggle")
    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        this.toggleTheme()
      })
    }

    // Search functionality
    const searchInput = document.querySelector(".search-container input")
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        this.handleSearch(e.target.value)
      })
    }

    // Add smooth hover effects to cards
    const statsCards = document.querySelectorAll(".stats-card")
    statsCards.forEach((card) => {
      card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-4px)"
      })

      card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0)"
      })
    })

    this.setupFormEventListeners()
  }

  setupFormEventListeners() {
    // Mandatory Period change handler
    const mandatoryPeriod = document.getElementById("mandatoryPeriod")
    const customDurationContainer = document.getElementById("customDurationContainer")

    if (mandatoryPeriod) {
      mandatoryPeriod.addEventListener("change", (e) => {
        if (e.target.value === "custom") {
          customDurationContainer.style.display = "block"
          customDurationContainer.classList.add("show")
        } else {
          customDurationContainer.style.display = "none"
          customDurationContainer.classList.remove("show")
        }
        this.calculateDeadlines()
      })
    }

    // Actual Deadline change handler
    const actualDeadline = document.getElementById("actualDeadline")
    if (actualDeadline) {
      actualDeadline.addEventListener("change", () => {
        this.calculateDeadlines()
      })
    }

    // Custom Duration change handler
    const customDuration = document.getElementById("customDuration")
    if (customDuration) {
      customDuration.addEventListener("input", () => {
        this.calculateDeadlines()
      })
    }

    // Form submission handler
    const addReminderForm = document.getElementById("addReminderForm")
    if (addReminderForm) {
      addReminderForm.addEventListener("submit", (e) => {
        e.preventDefault()
        this.handleFormSubmission()
      })
    }

    // File upload handler
    const uploadBtn = document.getElementById("uploadBtn")
    const referenceDocument = document.getElementById("referenceDocument")

    if (uploadBtn && referenceDocument) {
      uploadBtn.addEventListener("click", () => {
        referenceDocument.click()
      })

      referenceDocument.addEventListener("change", (e) => {
        if (e.target.files.length > 0) {
          const fileName = e.target.files[0].name
          this.showNotification(`File "${fileName}" selected successfully`, "success")
        }
      })
    }

    // Task table event listeners
    this.setupTaskTableEventListeners()
  }

  setupTaskTableEventListeners() {
    // Progress update handlers
    document.addEventListener("change", (e) => {
      if (e.target.classList.contains("progress-select")) {
        const row = e.target.closest("tr")
        const progressBar = row.querySelector(".progress-bar")
        const value = Number.parseInt(e.target.value)

        // Update progress bar
        progressBar.style.width = `${value}%`

        // Update progress bar color based on value
        progressBar.className = "progress-bar"
        if (value === 100) {
          progressBar.classList.add("bg-success")
        } else if (value >= 75) {
          progressBar.classList.add("bg-primary")
        } else if (value >= 50) {
          progressBar.classList.add("bg-info")
        } else if (value >= 25) {
          progressBar.classList.add("bg-warning")
        } else {
          progressBar.classList.add("bg-danger")
        }
      }
    })

    // Save progress handlers
    document.addEventListener("click", (e) => {
      if (e.target.classList.contains("save-progress") || e.target.closest(".save-progress")) {
        const button = e.target.classList.contains("save-progress") ? e.target : e.target.closest(".save-progress")
        const row = button.closest("tr")
        const progressSelect = row.querySelector(".progress-select")
        const progress = progressSelect.value
        const title = row.querySelector("td:nth-child(6)").textContent

        // Add loading state
        button.classList.add("loading")
        button.disabled = true

        // Simulate API call
        setTimeout(() => {
          button.classList.remove("loading")
          button.disabled = false
          this.showNotification(`Progress updated to ${progress}% for "${title}"`, "success")

          // If 100%, update status
          if (progress === "100") {
            const statusBadge = row.querySelector(".status-badge")
            statusBadge.className = "status-badge completed"
            statusBadge.textContent = "Completed"
            row.className = "task-row status-completed"
            row.setAttribute("data-status", "completed")
          }
        }, 1000)
      }
    })

    // View task handlers
    document.addEventListener("click", (e) => {
      if (e.target.classList.contains("view-task") || e.target.closest(".view-task")) {
        const row = e.target.closest("tr")
        const title = row.querySelector("td:nth-child(6)").textContent
        this.showTaskModal(title, row)
      }
    })

    // Edit task handlers
    document.addEventListener("click", (e) => {
      if (e.target.classList.contains("edit-task") || e.target.closest(".edit-task")) {
        const row = e.target.closest("tr")
        const title = row.querySelector("td:nth-child(6)").textContent
        this.showNotification(`Edit functionality for "${title}" will be implemented`, "info")
      }
    })

    // Filter handlers
    this.setupFilterHandlers()
  }

  setupFilterHandlers() {
    // In-charge page filters
    const applyFilters = document.getElementById("applyFilters")
    if (applyFilters) {
      applyFilters.addEventListener("click", () => {
        this.applyInchargeFilters()
      })
    }

    // Department page filters
    const applyDeptFilters = document.getElementById("applyDeptFilters")
    if (applyDeptFilters) {
      applyDeptFilters.addEventListener("click", () => {
        this.applyDepartmentFilters()
      })
    }

    // Division Head page filters
    const applyDivFilters = document.getElementById("applyDivFilters")
    if (applyDivFilters) {
      applyDivFilters.addEventListener("click", () => {
        this.applyDivisionFilters()
      })
    }

    // MD page filters
    const applyMdFilters = document.getElementById("applyMdFilters")
    if (applyMdFilters) {
      applyMdFilters.addEventListener("click", () => {
        this.applyMdFilters()
      })
    }

    // Export handlers
    const exportTasks = document.getElementById("exportTasks")
    if (exportTasks) {
      exportTasks.addEventListener("click", () => {
        this.exportTasksToCSV("incharge")
      })
    }

    const exportDeptTasks = document.getElementById("exportDeptTasks")
    if (exportDeptTasks) {
      exportDeptTasks.addEventListener("click", () => {
        this.exportTasksToCSV("department")
      })
    }

    // Division Head export handler
    const exportDivTasks = document.getElementById("exportDivTasks")
    if (exportDivTasks) {
      exportDivTasks.addEventListener("click", () => {
        this.exportTasksToCSV("division")
      })
    }

    // MD export handler
    const exportMdTasks = document.getElementById("exportMdTasks")
    if (exportMdTasks) {
      exportMdTasks.addEventListener("click", () => {
        this.exportTasksToCSV("md")
      })
    }

    // Generate Report handler for MD
    const generateReport = document.getElementById("generateReport")
    if (generateReport) {
      generateReport.addEventListener("click", () => {
        this.generateExecutiveReport()
      })
    }

    // Refresh handlers
    const refreshTasks = document.getElementById("refreshTasks")
    if (refreshTasks) {
      refreshTasks.addEventListener("click", () => {
        this.refreshTaskTable("incharge")
      })
    }

    const refreshDeptTasks = document.getElementById("refreshDeptTasks")
    if (refreshDeptTasks) {
      refreshDeptTasks.addEventListener("click", () => {
        this.refreshTaskTable("department")
      })
    }

    // Division Head refresh handler
    const refreshDivTasks = document.getElementById("refreshDivTasks")
    if (refreshDivTasks) {
      refreshDivTasks.addEventListener("click", () => {
        this.refreshTaskTable("division")
      })
    }

    // MD refresh handler
    const refreshMdTasks = document.getElementById("refreshMdTasks")
    if (refreshMdTasks) {
      refreshMdTasks.addEventListener("click", () => {
        this.refreshTaskTable("md")
      })
    }
  }

  applyInchargeFilters() {
    const categoryFilter = document.getElementById("categoryFilter").value
    const titleFilter = document.getElementById("titleFilter").value.toLowerCase()
    const statusFilter = document.getElementById("statusFilter").value

    const tableBody = document.getElementById("inchargeTasksBody")
    const rows = tableBody.querySelectorAll("tr")

    let visibleCount = 0

    rows.forEach((row) => {
      const category = row.getAttribute("data-category")
      const title = row.getAttribute("data-title").toLowerCase()
      const status = row.getAttribute("data-status")

      let showRow = true

      if (categoryFilter && category !== categoryFilter) showRow = false
      if (titleFilter && !title.includes(titleFilter)) showRow = false
      if (statusFilter && status !== statusFilter) showRow = false

      if (showRow) {
        row.style.display = ""
        visibleCount++
      } else {
        row.style.display = "none"
      }
    })

    this.showNotification(`Showing ${visibleCount} tasks`, "info")
  }

  applyDepartmentFilters() {
    const deptFilter = document.getElementById("deptFilter").value
    const categoryFilter = document.getElementById("deptCategoryFilter").value
    const titleFilter = document.getElementById("deptTitleFilter").value.toLowerCase()
    const inchargeFilter = document.getElementById("deptInchargeFilter").value
    const statusFilter = document.getElementById("deptStatusFilter").value

    const tableBody = document.getElementById("deptTasksBody")
    const rows = tableBody.querySelectorAll("tr")

    let visibleCount = 0

    rows.forEach((row) => {
      const category = row.getAttribute("data-category")
      const title = row.getAttribute("data-title").toLowerCase()
      const status = row.getAttribute("data-status")
      const incharge = row.querySelector("td:nth-child(4)").textContent

      let showRow = true

      if (categoryFilter && category !== categoryFilter) showRow = false
      if (titleFilter && !title.includes(titleFilter)) showRow = false
      if (statusFilter && status !== statusFilter) showRow = false
      if (inchargeFilter && incharge !== inchargeFilter) showRow = false

      if (showRow) {
        row.style.display = ""
        visibleCount++
      } else {
        row.style.display = "none"
      }
    })

    this.showNotification(`Showing ${visibleCount} department tasks`, "info")
  }

  applyDivisionFilters() {
    const divisionFilter = document.getElementById("divisionFilter").value
    const deptFilter = document.getElementById("divDeptFilter").value
    const categoryFilter = document.getElementById("divCategoryFilter").value
    const titleFilter = document.getElementById("divTitleFilter").value.toLowerCase()
    const inchargeFilter = document.getElementById("divInchargeFilter").value

    const tableBody = document.getElementById("divTasksBody")
    const rows = tableBody.querySelectorAll("tr")

    let visibleCount = 0

    rows.forEach((row) => {
      const division = row.cells[1].textContent
      const dept = row.cells[2].textContent
      const category = row.getAttribute("data-category")
      const title = row.getAttribute("data-title").toLowerCase()
      const incharge = row.cells[3].textContent

      let showRow = true

      if (divisionFilter && division !== divisionFilter) showRow = false
      if (deptFilter && dept !== deptFilter) showRow = false
      if (categoryFilter && category !== categoryFilter) showRow = false
      if (titleFilter && !title.includes(titleFilter)) showRow = false
      if (inchargeFilter && incharge !== inchargeFilter) showRow = false

      if (showRow) {
        row.style.display = ""
        visibleCount++
      } else {
        row.style.display = "none"
      }
    })

    this.showNotification(`Showing ${visibleCount} division tasks`, "info")
  }

  applyMdFilters() {
    const divisionFilter = document.getElementById("mdDivisionFilter").value
    const deptFilter = document.getElementById("mdDeptFilter").value
    const categoryFilter = document.getElementById("mdCategoryFilter").value
    const titleFilter = document.getElementById("mdTitleFilter").value.toLowerCase()
    const inchargeFilter = document.getElementById("mdInchargeFilter").value

    const tableBody = document.getElementById("mdTasksBody")
    const rows = tableBody.querySelectorAll("tr")

    let visibleCount = 0

    rows.forEach((row) => {
      const division = row.cells[1].textContent
      const dept = row.cells[2].textContent
      const category = row.getAttribute("data-category")
      const title = row.getAttribute("data-title").toLowerCase()
      const incharge = row.cells[3].textContent

      let showRow = true

      if (divisionFilter && division !== divisionFilter) showRow = false
      if (deptFilter && dept !== deptFilter) showRow = false
      if (categoryFilter && category !== categoryFilter) showRow = false
      if (titleFilter && !title.includes(titleFilter)) showRow = false
      if (inchargeFilter && incharge !== inchargeFilter) showRow = false

      if (showRow) {
        row.style.display = ""
        visibleCount++
      } else {
        row.style.display = "none"
      }
    })

    this.showNotification(`Showing ${visibleCount} organization tasks`, "info")
  }

  exportTasksToCSV(type) {
    const tableMap = {
      incharge: "inchargeTasksTable",
      department: "deptTasksTable",
      division: "divTasksTable",
      md: "mdTasksTable",
    }

    const tableId = tableMap[type]
    const table = document.getElementById(tableId)
    const rows = table.querySelectorAll("tr")

    let csv = ""

    // Add headers
    const headers = Array.from(rows[0].cells).map((cell) => cell.textContent.trim())
    csv += headers.join(",") + "\n"

    // Add data rows (skip header row)
    for (let i = 1; i < rows.length; i++) {
      if (rows[i].style.display !== "none") {
        const cells = Array.from(rows[i].cells).map((cell) => {
          // Clean cell content
          let content = cell.textContent.trim()
          // Handle special cases like progress and buttons
          if (cell.querySelector(".progress-select")) {
            content = cell.querySelector(".progress-select").value + "%"
          } else if (cell.querySelector(".btn")) {
            content = "Actions Available"
          }
          return `"${content}"`
        })
        csv += cells.join(",") + "\n"
      }
    }

    // Download CSV
    const blob = new Blob([csv], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${type}_tasks_${new Date().toISOString().split("T")[0]}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)

    this.showNotification(`${type} tasks exported successfully`, "success")
  }

  generateExecutiveReport() {
    const generateBtn = document.getElementById("generateReport")
    generateBtn.classList.add("loading")
    generateBtn.disabled = true

    // Simulate report generation
    setTimeout(() => {
      generateBtn.classList.remove("loading")
      generateBtn.disabled = false

      // Create comprehensive report data
      const reportData = {
        generatedDate: new Date().toLocaleDateString(),
        totalTasks: 170,
        completedTasks: 85,
        onTrackTasks: 42,
        atRiskTasks: 28,
        criticalTasks: 15,
        divisions: {
          S: { completion: 82, tasks: 45 },
          North: { completion: 68, tasks: 38 },
          South: { completion: 75, tasks: 42 },
          East: { completion: 88, tasks: 45 },
        },
        categories: {
          govt: 45,
          eversafe: 32,
          self: 28,
        },
      }

      this.downloadExecutiveReport(reportData)
      this.showNotification("Executive report generated successfully", "success")
    }, 2000)
  }

  downloadExecutiveReport(data) {
    const reportContent = `
EXECUTIVE DASHBOARD REPORT
Generated: ${data.generatedDate}

SUMMARY STATISTICS
==================
Total Tasks: ${data.totalTasks}
Completed Tasks: ${data.completedTasks} (${Math.round((data.completedTasks / data.totalTasks) * 100)}%)
On Track Tasks: ${data.onTrackTasks}
At Risk Tasks: ${data.atRiskTasks}
Critical Tasks: ${data.criticalTasks}

DIVISION PERFORMANCE
===================
S Division: ${data.divisions.S.completion}% completion (${data.divisions.S.tasks} tasks)
North Division: ${data.divisions.North.completion}% completion (${data.divisions.North.tasks} tasks)
South Division: ${data.divisions.South.completion}% completion (${data.divisions.South.tasks} tasks)
East Division: ${data.divisions.East.completion}% completion (${data.divisions.East.tasks} tasks)

CATEGORY BREAKDOWN
==================
Government Requirements: ${data.categories.govt} tasks
Eversafe Requirements: ${data.categories.eversafe} tasks
Self Reminders: ${data.categories.self} tasks

RECOMMENDATIONS
===============
1. Focus immediate attention on ${data.criticalTasks} critical overdue tasks
2. Monitor ${data.atRiskTasks} at-risk tasks approaching deadlines
3. North Division requires additional support (${data.divisions.North.completion}% completion)
4. Continue current strategies for East Division (${data.divisions.East.completion}% completion)

Report generated by EA Prompter Dashboard System
    `

    const blob = new Blob([reportContent], { type: "text/plain" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `executive_report_${new Date().toISOString().split("T")[0]}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  }

  refreshTaskTable(type) {
    const refreshBtnMap = {
      incharge: "refreshTasks",
      department: "refreshDeptTasks",
      division: "refreshDivTasks",
      md: "refreshMdTasks",
    }

    const refreshBtn = document.getElementById(refreshBtnMap[type])
    refreshBtn.classList.add("loading")
    refreshBtn.disabled = true

    // Simulate API refresh
    setTimeout(() => {
      refreshBtn.classList.remove("loading")
      refreshBtn.disabled = false
      this.showNotification(`${type} tasks refreshed`, "success")

      // Update stats based on role type
      switch (type) {
        case "incharge":
          this.updateInchargeStats()
          break
        case "department":
          this.updateDepartmentStats()
          break
        case "division":
          this.updateDivisionStats()
          break
        case "md":
          this.updateMdStats()
          break
      }
    }, 1500)
  }

  updateDivisionStats() {
    const stats = {
      completed: Math.floor(Math.random() * 35) + 20,
      normal: Math.floor(Math.random() * 25) + 10,
      warning: Math.floor(Math.random() * 18) + 8,
      danger: Math.floor(Math.random() * 25) + 12,
    }

    document.getElementById("divCompletedCount").textContent = stats.completed
    document.getElementById("divNormalCount").textContent = stats.normal
    document.getElementById("divWarningCount").textContent = stats.warning
    document.getElementById("divDangerCount").textContent = stats.danger
  }

  updateMdStats() {
    const stats = {
      completed: Math.floor(Math.random() * 50) + 70,
      normal: Math.floor(Math.random() * 30) + 35,
      warning: Math.floor(Math.random() * 20) + 20,
      danger: Math.floor(Math.random() * 15) + 10,
    }

    document.getElementById("mdCompletedCount").textContent = stats.completed
    document.getElementById("mdNormalCount").textContent = stats.normal
    document.getElementById("mdWarningCount").textContent = stats.warning
    document.getElementById("mdDangerCount").textContent = stats.danger
  }

  showTaskModal(title, row) {
    // Create modal content
    const modalContent = `
      <div class="modal fade" id="taskModal" tabindex="-1">
        <div class="modal-dialog modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Task Details: ${title}</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body">
              <div class="row g-3">
                <div class="col-md-6">
                  <strong>Division:</strong> ${row.cells[1].textContent}
                </div>
                <div class="col-md-6">
                  <strong>Department:</strong> ${row.cells[2].textContent}
                </div>
                <div class="col-md-6">
                  <strong>Accountable Person:</strong> ${row.cells[3].textContent}
                </div>
                <div class="col-md-6">
                  <strong>Category:</strong> ${row.cells[4].textContent}
                </div>
                <div class="col-md-4">
                  <strong>Min Deadline:</strong> ${row.cells[6].textContent}
                </div>
                <div class="col-md-4">
                  <strong>Max Deadline:</strong> ${row.cells[7].textContent}
                </div>
                <div class="col-md-4">
                  <strong>Actual Deadline:</strong> ${row.cells[8].textContent}
                </div>
                <div class="col-md-6">
                  <strong>Frequency:</strong> ${row.cells[10].textContent}
                </div>
                <div class="col-md-6">
                  <strong>Days Left:</strong> ${row.cells[13].textContent}
                </div>
                <div class="col-12">
                  <strong>Current Progress:</strong>
                  <div class="progress mt-2" style="height: 10px;">
                    <div class="progress-bar ${row.querySelector(".progress-bar").className.split(" ").pop()}" 
                         style="width: ${row.querySelector(".progress-bar").style.width}">
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
              <button type="button" class="btn btn-primary">Edit Task</button>
            </div>
          </div>
        </div>
      </div>
    `

    // Remove existing modal
    const existingModal = document.getElementById("taskModal")
    if (existingModal) {
      existingModal.remove()
    }

    // Add modal to body
    document.body.insertAdjacentHTML("beforeend", modalContent)

    // Show modal
    const modal = new window.bootstrap.Modal(document.getElementById("taskModal"))
    modal.show()
  }

  updateInchargeStats() {
    const stats = {
      completed: Math.floor(Math.random() * 30) + 15,
      normal: Math.floor(Math.random() * 20) + 5,
      warning: Math.floor(Math.random() * 15) + 5,
      danger: Math.floor(Math.random() * 25) + 10,
    }

    document.getElementById("inchargeCompletedCount").textContent = stats.completed
    document.getElementById("inchargeNormalCount").textContent = stats.normal
    document.getElementById("inchargeWarningCount").textContent = stats.warning
    document.getElementById("inchargeDangerCount").textContent = stats.danger
  }

  updateDepartmentStats() {
    const stats = {
      completed: Math.floor(Math.random() * 25) + 10,
      normal: Math.floor(Math.random() * 15) + 5,
      warning: Math.floor(Math.random() * 12) + 3,
      danger: Math.floor(Math.random() * 20) + 8,
    }

    document.getElementById("deptCompletedCount").textContent = stats.completed
    document.getElementById("deptNormalCount").textContent = stats.normal
    document.getElementById("deptWarningCount").textContent = stats.warning
    document.getElementById("deptDangerCount").textContent = stats.danger
  }

  calculateDeadlines() {
    const actualDeadlineInput = document.getElementById("actualDeadline")
    const mandatoryPeriodSelect = document.getElementById("mandatoryPeriod")
    const customDurationInput = document.getElementById("customDuration")
    const minimumDeadlineInput = document.getElementById("minimumDeadline")
    const maximumDeadlineInput = document.getElementById("maximumDeadline")

    if (!actualDeadlineInput.value || !mandatoryPeriodSelect.value) {
      minimumDeadlineInput.value = ""
      maximumDeadlineInput.value = ""
      return
    }

    const actualDeadline = new Date(actualDeadlineInput.value)
    let mandatoryPeriodDays

    if (mandatoryPeriodSelect.value === "custom") {
      mandatoryPeriodDays = Number.parseInt(customDurationInput.value) || 0
    } else {
      mandatoryPeriodDays = Number.parseInt(mandatoryPeriodSelect.value)
    }

    if (mandatoryPeriodDays === 0) {
      minimumDeadlineInput.value = ""
      maximumDeadlineInput.value = ""
      return
    }

    // Calculate using the formula from the specification
    // Minimum Deadline = AD - MP (full duration before actual deadline)
    const minimumDeadline = new Date(actualDeadline)
    minimumDeadline.setDate(minimumDeadline.getDate() - mandatoryPeriodDays)

    // Maximum Deadline = AD - (MP ÷ 2) (half of mandatory period before actual deadline)
    const maximumDeadline = new Date(actualDeadline)
    maximumDeadline.setDate(maximumDeadline.getDate() - Math.floor(mandatoryPeriodDays / 2))

    // Format dates for input fields
    minimumDeadlineInput.value = this.formatDateForInput(minimumDeadline)
    maximumDeadlineInput.value = this.formatDateForInput(maximumDeadline)
  }

  formatDateForInput(date) {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, "0")
    const day = String(date.getDate()).padStart(2, "0")
    return `${year}-${month}-${day}`
  }

  handleFormSubmission() {
    const formData = this.collectFormData()

    if (this.validateForm(formData)) {
      this.submitReminder(formData)
    }
  }

  collectFormData() {
    return {
      staffName: document.getElementById("staffName").value,
      reminderType: document.getElementById("reminderType").value,
      title: document.getElementById("title").value,
      department: document.getElementById("department").value,
      division: document.getElementById("division").value,
      inchargePerson: document.getElementById("inchargePerson").value,
      accountablePerson: document.getElementById("accountablePerson").value,
      category: document.getElementById("category").value,
      frequency: document.getElementById("frequency").value,
      actualDeadline: document.getElementById("actualDeadline").value,
      mandatoryPeriod: document.getElementById("mandatoryPeriod").value,
      customDuration: document.getElementById("customDuration").value,
      minimumDeadline: document.getElementById("minimumDeadline").value,
      maximumDeadline: document.getElementById("maximumDeadline").value,
      referenceDocument: document.getElementById("referenceDocument").files[0],
    }
  }

  validateForm(formData) {
    const requiredFields = [
      "reminderType",
      "title",
      "department",
      "division",
      "inchargePerson",
      "accountablePerson",
      "category",
      "frequency",
      "actualDeadline",
      "mandatoryPeriod",
    ]

    let isValid = true
    const errors = []

    requiredFields.forEach((field) => {
      const element = document.getElementById(field)
      if (!formData[field]) {
        element.classList.add("is-invalid")
        isValid = false
        errors.push(`${field.replace(/([A-Z])/g, " $1").toLowerCase()} is required`)
      } else {
        element.classList.remove("is-invalid")
        element.classList.add("is-valid")
      }
    })

    // Validate custom duration if selected
    if (formData.mandatoryPeriod === "custom" && !formData.customDuration) {
      document.getElementById("customDuration").classList.add("is-invalid")
      isValid = false
      errors.push("Custom duration is required when selected")
    }

    // Validate date logic
    if (formData.actualDeadline && formData.minimumDeadline) {
      const actualDate = new Date(formData.actualDeadline)
      const minDate = new Date(formData.minimumDeadline)

      if (minDate >= actualDate) {
        document.getElementById("actualDeadline").classList.add("is-invalid")
        isValid = false
        errors.push("Actual deadline must be after minimum deadline")
      }
    }

    if (!isValid) {
      this.showNotification(`Please fix the following errors: ${errors.join(", ")}`, "error")
    }

    return isValid
  }

  submitReminder(formData) {
    // Simulate API call
    this.showNotification("Submitting reminder...", "info")

    setTimeout(() => {
      // Simulate successful submission
      this.showNotification("Reminder created successfully! Email notifications have been sent.", "success")

      // Reset form
      document.getElementById("addReminderForm").reset()
      document.getElementById("minimumDeadline").value = ""
      document.getElementById("maximumDeadline").value = ""
      document.getElementById("customDurationContainer").style.display = "none"

      // Remove validation classes
      document.querySelectorAll(".is-valid, .is-invalid").forEach((el) => {
        el.classList.remove("is-valid", "is-invalid")
      })

      // Optionally redirect to dashboard
      setTimeout(() => {
        this.loadPage("dashboard")
        this.setActiveNavLink(document.querySelector('[data-page="dashboard"]'))
      }, 2000)
    }, 1500)
  }

  showNotification(message, type = "info") {
    // Create toast notification
    const toastContainer = this.getOrCreateToastContainer()
    const toast = this.createToast(message, type)

    toastContainer.appendChild(toast)

    // Show toast
    setTimeout(() => {
      toast.classList.add("show")
    }, 100)

    // Auto remove after 5 seconds
    setTimeout(() => {
      toast.classList.remove("show")
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast)
        }
      }, 300)
    }, 5000)
  }

  getOrCreateToastContainer() {
    let container = document.getElementById("toastContainer")
    if (!container) {
      container = document.createElement("div")
      container.id = "toastContainer"
      container.className = "toast-container position-fixed top-0 end-0 p-3"
      container.style.zIndex = "9999"
      document.body.appendChild(container)
    }
    return container
  }

  createToast(message, type) {
    const toast = document.createElement("div")
    toast.className = `toast align-items-center text-white bg-${this.getBootstrapColorClass(type)} border-0`
    toast.setAttribute("role", "alert")

    toast.innerHTML = `
      <div class="d-flex">
        <div class="toast-body">
          <i class="bi ${this.getIconClass(type)} me-2"></i>
          ${message}
        </div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
      </div>
    `

    return toast
  }

  getBootstrapColorClass(type) {
    const colorMap = {
      success: "success",
      error: "danger",
      warning: "warning",
      info: "primary",
    }
    return colorMap[type] || "primary"
  }

  getIconClass(type) {
    const iconMap = {
      success: "bi-check-circle",
      error: "bi-exclamation-circle",
      warning: "bi-exclamation-triangle",
      info: "bi-info-circle",
    }
    return iconMap[type] || "bi-info-circle"
  }

  // Method to update stats (will be used when integrating with data)
  updateStats(stats) {
    const statsElements = {
      completed: document.querySelector(".stats-card.completed .stats-number"),
      normal: document.querySelector(".stats-card.normal .stats-number"),
      warning: document.querySelector(".stats-card.warning .stats-number"),
      danger: document.querySelector(".stats-card.danger .stats-number"),
    }

    Object.keys(stats).forEach((key) => {
      if (statsElements[key]) {
        statsElements[key].textContent = stats[key]
      }
    })
  }
}

// Initialize the dashboard when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  window.dashboard = new EAPrompterDashboard()
})

// Add some sample data and interactions for demonstration
document.addEventListener("DOMContentLoaded", () => {
  // Simulate real-time updates
  setTimeout(() => {
    const notification = document.querySelector(".position-absolute.badge")
    if (notification) {
      notification.textContent = "5"
      notification.classList.add("animate__animated", "animate__pulse")
    }
  }, 3000)

  // Add click handlers for table rows
  const tableRows = document.querySelectorAll(".task-row")
  tableRows.forEach((row) => {
    row.addEventListener("click", () => {
      row.style.backgroundColor = "var(--bg-tertiary)"
      setTimeout(() => {
        row.style.backgroundColor = ""
      }, 200)
    })
  })
})
