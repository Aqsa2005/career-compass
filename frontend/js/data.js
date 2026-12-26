
/**
 * CareerCompass - Data Service
 * Connects the frontend to the deployed Render FastAPI backend.
 */

const API_BASE_URL = "https://career-compass-backend-ssc5.onrender.com";

/**
 * Check backend connection
 */
async function loadDatabase() {
  try {
    const response = await fetch(`${API_BASE_URL}/`);

    if (!response.ok) {
      throw new Error(`Backend error: ${response.status}`);
    }

    return { success: true };
  } catch (error) {
    console.error("Error contacting CareerCompass backend:", error);
    return { success: false };
  }
}

/**
 * Get careers
 */
async function getCareers(path = null, selectedInterests = []) {
  try {
    let url = `${API_BASE_URL}/careers`;

    if (path) {
      const params = new URLSearchParams({ path });

      if (selectedInterests.length > 0) {
        params.set("interests", selectedInterests.join(","));
      }

      url = `${API_BASE_URL}/careers/match?${params.toString()}`;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch careers: ${response.status}`);
    }

    let results = await response.json();

    if (!path && selectedInterests.length > 0) {
      const lowerSelected = selectedInterests.map(i => i.toLowerCase());

      results = results.filter(career =>
        (career.interests || []).some(interest =>
          lowerSelected.includes(interest.toLowerCase())
        )
      );
    }

    return results;
  } catch (error) {
    console.error("Error in getCareers:", error);
    throw error;
  }
}

/**
 * Get career paths
 */
async function getPaths() {
  try {
    const response = await fetch(`${API_BASE_URL}/paths`);

    if (!response.ok) {
      throw new Error(`Failed to fetch paths: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error in getPaths:", error);
    throw error;
  }
}

/**
 * Get one career by ID
 */
async function getCareerById(id) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/career/${encodeURIComponent(id)}`
    );

    if (response.status === 404) return null;

    if (!response.ok) {
      throw new Error(`Failed to fetch career: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error in getCareerById:", error);
    throw error;
  }
}

/**
 * Get entrance exams
 */
async function getExams() {
  try {
    const response = await fetch(`${API_BASE_URL}/exams`);

    if (!response.ok) {
      throw new Error(`Failed to fetch exams: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error in getExams:", error);
    throw error;
  }
}

/**
 * Get one exam by ID
 */
async function getExamById(id) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/exam/${encodeURIComponent(id)}`
    );

    if (response.status === 404) return null;

    if (!response.ok) {
      throw new Error(`Failed to fetch exam: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error in getExamById:", error);
    throw error;
  }
}

/**
 * Get colleges and apply filters
 */
async function getColleges(pathFilter = null, locationFilter = null) {
  try {
    const response = await fetch(`${API_BASE_URL}/colleges`);

    if (!response.ok) {
      throw new Error(`Failed to fetch colleges: ${response.status}`);
    }

    let collegesList = await response.json();

    if (locationFilter) {
      const locLower = locationFilter.toLowerCase();

      collegesList = collegesList.filter(c =>
        (c.location || "").toLowerCase() === locLower
      );
    }

    if (pathFilter) {
      const pathLower = pathFilter.toLowerCase();

      collegesList = collegesList.filter(c =>
        (c.paths || []).some(p =>
          p.toLowerCase() === pathLower
        )
      );
    }

    return collegesList.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  } catch (error) {
    console.error("Error in getColleges:", error);
    throw error;
  }
}

/**
 * AI College Advisor
 */
async function consultCollegesAI(query) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/ai/colleges/consult?query=${encodeURIComponent(query)}`
    );

    if (!response.ok) {
      throw new Error(`AI College consultation failed: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error in consultCollegesAI:", error);
    throw error;
  }
}

/**
 * AI Exam Guide
 */
async function consultExamsAI(query) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/ai/exams/consult?query=${encodeURIComponent(query)}`
    );

    if (!response.ok) {
      throw new Error(`AI Exam consultation failed: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error in consultExamsAI:", error);
    throw error;
  }
}

/**
 * Expose functions globally
 */
window.CareerCompassData = {
  loadDatabase,
  getPaths,
  getCareers,
  getCareerById,
  getExams,
  getExamById,
  getColleges,
  consultCollegesAI,
  consultExamsAI
};
